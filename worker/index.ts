/**
 * Cloudflare Worker μπροστά από τις στατικές σελίδες (φάκελος out/).
 * 1. thebillmethod.gr → vasilisvasiliadis.gr (αρχική → /bill-method· τα υπόλοιπα 1:1)
 * 2. POST /api/billscore → ξαναϋπολογίζει το σκορ και γράφει τον συνδρομητή στο MailerLite
 * 3. POST /api/ebook → γράφει τον αναγνώστη στο group «E-book · Αποτυχημένος» (το MailerLite στέλνει το βιβλίο)
 * 4. Όλα τα άλλα → στατικά αρχεία
 */
import {
  type Answer,
  type Path,
  firstStep,
  gradeMeaning,
  questions,
  scoreResult,
} from "../src/lib/billscore";
import { limits, turnoverOptions } from "../src/lib/mentoring";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  MAILERLITE_API_KEY: string;
  MAILERLITE_GROUP_ID: string;
  MAILERLITE_MENTORING_GROUP_ID: string;
  MAILERLITE_EBOOK_GROUP_ID: string;
  MAILERLITE_CONTACT_GROUP_ID: string;
  MAIN_HOST: string;
}

const pillarName = { build: "Χτίσε", improve: "Βελτίωσε", lead: "Οδήγησε", levelup: "Ανέβα" } as const;
const validAnswers: Answer[] = ["yes", "partly", "no"];
const emailRe = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
/** Τηλέφωνο: ψηφία, κενά, +, -, παρενθέσεις· 10 έως 15 ψηφία συνολικά. */
const phoneOk = (p: string) => /^[+\d\s()-]{10,22}$/.test(p) && (p.match(/\d/g)?.length ?? 0) >= 10 && (p.match(/\d/g)?.length ?? 0) <= 15;
const contactTopics = ["Mentoring", "Σεμινάριο / workshop", "Ομιλία", "Η μέθοδος Bill", "Κάτι άλλο"];

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

async function handleBillScore(request: Request, env: Env): Promise<Response> {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).hostname !== new URL(request.url).hostname) {
    return json({ ok: false, error: "origin" }, 403);
  }
  let body: {
    email?: unknown;
    path?: unknown;
    answers?: unknown;
    win?: unknown;
    updates?: unknown;
    remind?: unknown;
    website?: unknown; // honeypot
  };
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "body" }, 400);
  }
  if (typeof body.website === "string" && body.website !== "") return json({ ok: true }); // bot

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const path = body.path === "starting" ? "starting" : body.path === "running" ? "running" : null;
  const answers = Array.isArray(body.answers) ? (body.answers as unknown[]) : [];
  if (!emailRe.test(email)) return json({ ok: false, error: "email" }, 400);
  if (!path) return json({ ok: false, error: "path" }, 400);
  if (answers.length !== questions.length || !answers.every((a) => validAnswers.includes(a as Answer))) {
    return json({ ok: false, error: "answers" }, 400);
  }

  const r = scoreResult(answers as Answer[]);
  const win = typeof body.win === "string" ? body.win.slice(0, 250) : "";
  const updates = body.updates === true;
  const remind = body.remind === true;

  const fields: Record<string, string | number> = {
    bill_score: r.total,
    bill_grade: r.grade,
    bill_keimeno_vathmidas: gradeMeaning[r.grade],
    bill_xtise: r.byPillar.build,
    bill_veltiose: r.byPillar.improve,
    bill_odigise: r.byPillar.lead,
    bill_anevaa: r.byPillar.levelup,
    pilwnas_ekkinisis: pillarName[r.start],
    bill_proto_vima: firstStep[r.start],
    diadromi: (path as Path) === "starting" ? "Ξεκινάω" : "Έχω ήδη επιχείρηση",
    eghkrisi_enimerwseon: updates ? `Ναι, ${new Date().toISOString().slice(0, 10)}` : "Όχι",
    bill_ypenthymisi: remind ? "Ναι" : "Όχι",
  };
  if (win) fields.bill_proti_niki = win;

  let res: Response;
  try {
    res = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.MAILERLITE_API_KEY}`,
      "content-type": "application/json",
      accept: "application/json",
    },
      body: JSON.stringify({ email, fields, groups: [env.MAILERLITE_GROUP_ID] }),
    });
  } catch (err) {
    console.error("mailerlite unreachable", err);
    return json({ ok: false, error: "provider" }, 502);
  }
  if (!res.ok) {
    console.error("mailerlite", res.status, await res.text());
    return json({ ok: false, error: "provider" }, 502);
  }
  return json({ ok: true });
}

/** Λίστα αναμονής για προϊόντα και υπηρεσίες που δεν έχουν ανοίξει ακόμα. */
const fairPriceOptions = ["lt20", "20-30", "30-40", "40-50", "gt50"];
const waitlistInterests = ["paketo-bill", "vivlio", "vivlio-workbook", "pliris", "workbook", "excel", "prompts", "e-course"];

async function handleWaitlist(request: Request, env: Env): Promise<Response> {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).hostname !== new URL(request.url).hostname) {
    return json({ ok: false, error: "origin" }, 403);
  }
  let body: { email?: unknown; interest?: unknown; fairPrice?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "body" }, 400);
  }
  if (typeof body.website === "string" && body.website !== "") return json({ ok: true }); // bot

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const interest = typeof body.interest === "string" ? body.interest : "";
  if (!emailRe.test(email)) return json({ ok: false, error: "email" }, 400);
  if (!waitlistInterests.includes(interest)) return json({ ok: false, error: "interest" }, 400);
  const fairPrice = typeof body.fairPrice === "string" && fairPriceOptions.includes(body.fairPrice) ? body.fairPrice : "";

  const send = (payload: unknown) =>
    fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.MAILERLITE_API_KEY}`,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

  try {
    // Πεδία MailerLite (κείμενο): «lista_anamonis» και «dikaia_timi». Αν κάποιο δεν υπάρχει (422),
    // ξαναδοκιμάζουμε με λιγότερα πεδία ώστε ο συνδρομητής να μην χαθεί.
    const base = { email, groups: [env.MAILERLITE_GROUP_ID] };
    let res = await send({ ...base, fields: { lista_anamonis: interest, ...(fairPrice ? { dikaia_timi: fairPrice } : {}) } });
    if (res.status === 422 && fairPrice) res = await send({ ...base, fields: { lista_anamonis: interest } });
    if (res.status === 422) res = await send(base);
    if (!res.ok) {
      console.error("mailerlite waitlist", res.status, await res.text());
      return json({ ok: false, error: "provider" }, 502);
    }
  } catch (err) {
    console.error("mailerlite unreachable", err);
    return json({ ok: false, error: "provider" }, 502);
  }
  return json({ ok: true });
}

/** Δωρεάν e-book «Αποτυχημένος»: email + συγκατάθεση → group του MailerLite, που στέλνει το βιβλίο. */
async function handleEbook(request: Request, env: Env): Promise<Response> {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).hostname !== new URL(request.url).hostname) {
    return json({ ok: false, error: "origin" }, 403);
  }
  let body: { email?: unknown; consent?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "body" }, 400);
  }
  if (typeof body.website === "string" && body.website !== "") return json({ ok: true }); // bot

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!emailRe.test(email)) return json({ ok: false, error: "email" }, 400);
  if (body.consent !== true) return json({ ok: false, error: "consent" }, 400);

  try {
    const res = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.MAILERLITE_API_KEY}`,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({ email, groups: [env.MAILERLITE_EBOOK_GROUP_ID] }),
    });
    if (!res.ok) {
      console.error("mailerlite ebook", res.status, await res.text());
      return json({ ok: false, error: "provider" }, 502);
    }
  } catch (err) {
    console.error("mailerlite unreachable", err);
    return json({ ok: false, error: "provider" }, 502);
  }
  return json({ ok: true });
}

/** Φόρμα επικοινωνίας: γράφεται στο group «Επικοινωνία · φόρμα site»· το MailerLite στέλνει αυτόματη απάντηση. */
async function handleContact(request: Request, env: Env): Promise<Response> {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).hostname !== new URL(request.url).hostname) {
    return json({ ok: false, error: "origin" }, 403);
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "body" }, 400);
  }
  if (typeof body.website === "string" && body.website !== "") return json({ ok: true }); // bot

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const email = str("email").toLowerCase();
  const name = str("name").slice(0, 120);
  const phone = str("phone").slice(0, 22);
  const topic = str("topic");
  const message = str("message").slice(0, 2000);

  if (name.length < 2) return json({ ok: false, error: "name" }, 400);
  if (!emailRe.test(email)) return json({ ok: false, error: "email" }, 400);
  if (!phoneOk(phone)) return json({ ok: false, error: "phone" }, 400);
  if (!contactTopics.includes(topic)) return json({ ok: false, error: "topic" }, 400);
  if (message.length < 5) return json({ ok: false, error: "message" }, 400);
  if (body.consent !== true) return json({ ok: false, error: "consent" }, 400);

  try {
    const res = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.MAILERLITE_API_KEY}`,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        email,
        fields: { name, phone, epikoinonia_thema: topic, epikoinonia_minima: message },
        groups: [env.MAILERLITE_CONTACT_GROUP_ID],
      }),
    });
    if (!res.ok) {
      console.error("mailerlite contact", res.status, await res.text());
      return json({ ok: false, error: "provider" }, 502);
    }
  } catch (err) {
    console.error("mailerlite unreachable", err);
    return json({ ok: false, error: "provider" }, 502);
  }
  return json({ ok: true });
}

/** Αίτηση Mentoring 1 προς 1: γράφεται στο group «Mentoring αιτήσεις» του MailerLite. */
async function handleMentoring(request: Request, env: Env): Promise<Response> {
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).hostname !== new URL(request.url).hostname) {
    return json({ ok: false, error: "origin" }, 403);
  }
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "body" }, 400);
  }
  if (typeof body.website === "string" && body.website !== "") return json({ ok: true }); // bot

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const email = str("email").toLowerCase();
  const name = str("name").slice(0, 120);
  const phone = str("phone").slice(0, 22);
  const business = str("business");
  const pain = str("pain");
  const change = str("change");
  const why = str("why");
  const turnover = turnoverOptions.find((o) => o.value === str("turnover"));

  if (!emailRe.test(email)) return json({ ok: false, error: "email" }, 400);
  if (name.length < 2) return json({ ok: false, error: "name" }, 400);
  if (!phoneOk(phone)) return json({ ok: false, error: "phone" }, 400);
  if (body.consent !== true) return json({ ok: false, error: "consent" }, 400);
  if (!turnover) return json({ ok: false, error: "turnover" }, 400);
  const tooShort = (v: string, l: { min: number }) => v.length < l.min;
  if (tooShort(business, limits.business) || tooShort(pain, limits.pain) || tooShort(change, limits.change) || tooShort(why, limits.why)) {
    return json({ ok: false, error: "answers" }, 400);
  }

  try {
    const res = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.MAILERLITE_API_KEY}`,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        email,
        fields: {
          name,
          phone,
          mentoring_epixeirisi: business.slice(0, limits.business.max),
          mentoring_tziros: turnover.label,
          mentoring_pnigei: pain.slice(0, limits.pain.max),
          mentoring_allagi: change.slice(0, limits.change.max),
          mentoring_giati_tora: why.slice(0, limits.why.max),
        },
        groups: [env.MAILERLITE_MENTORING_GROUP_ID],
      }),
    });
    // Δεν «σιωπούμε» αποτυχία: μια χαμένη αίτηση είναι χειρότερη από ένα μήνυμα σφάλματος.
    if (!res.ok) {
      console.error("mailerlite mentoring", res.status, await res.text());
      return json({ ok: false, error: "provider" }, 502);
    }
  } catch (err) {
    console.error("mailerlite unreachable", err);
    return json({ ok: false, error: "provider" }, 502);
  }
  return json({ ok: true });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (/^(www\.)?thebillmethod\.gr$/.test(url.hostname)) {
      const target = url.pathname === "/" ? "/bill-method" : url.pathname;
      return Response.redirect(`https://${env.MAIN_HOST}${target}${url.search}`, 301);
    }
    if (url.hostname === `www.${env.MAIN_HOST}`) {
      return Response.redirect(`https://${env.MAIN_HOST}${url.pathname}${url.search}`, 301);
    }

    if (url.pathname === "/api/billscore") {
      if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);
      return handleBillScore(request, env);
    }

    if (url.pathname === "/api/mentoring") {
      if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);
      return handleMentoring(request, env);
    }

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);
      return handleContact(request, env);
    }

    if (url.pathname === "/api/ebook") {
      if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);
      return handleEbook(request, env);
    }

    if (url.pathname === "/api/waitlist") {
      if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);
      return handleWaitlist(request, env);
    }

    const res = await env.ASSETS.fetch(request);
    // Η κρυφή διεύθυνση δοκιμής (*.workers.dev) δεν εμφανίζεται στις μηχανές αναζήτησης
    if (url.hostname.endsWith(".workers.dev")) {
      const out = new Response(res.body, res);
      out.headers.set("X-Robots-Tag", "noindex, nofollow");
      return out;
    }
    return res;
  },
};
