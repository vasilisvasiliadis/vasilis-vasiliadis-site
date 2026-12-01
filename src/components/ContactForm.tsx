"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Lines } from "./Lines";
import { buttonBase } from "./ui";

export const contactTopics = [
  { label: "Mentoring", text: "Ένας προς έναν, κύκλος 90 ημερών." },
  { label: "Σεμινάριο / workshop", text: "Για επιμελητήρια, συλλόγους, εταιρείες." },
  { label: "Ομιλία", text: "Ημερομηνία, πόλη, κοινό, πόσοι θα είστε." },
  { label: "Η μέθοδος Bill", text: "Ερώτηση για αγορά, αρχείο ή επιστροφή." },
  { label: "Κάτι άλλο", text: "Ό,τι δεν χωράει στα παραπάνω." },
];

const input =
  "mt-1 min-h-12 w-full border-2 border-ink bg-white px-4 py-2 text-lg text-ink outline-none focus:border-dot";
const label = "block font-display text-lg font-bold text-ink";

/** Φόρμα επικοινωνίας → /api/contact (Worker → MailerLite, που στέλνει αυτόματη απάντηση). */
export function ContactForm() {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) {
      setError("Τσέκαρε το κουτάκι για να σταλεί το μήνυμα.");
      setState("error");
      return;
    }
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => ((fd.get(k) as string) ?? "").trim();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          phone: get("phone"),
          topic: get("topic"),
          message: get("message"),
          consent: true,
          website: get("website"),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setState("sent");
        return;
      }
      const msg: Record<string, string> = {
        name: "Γράψε το όνομά σου.",
        email: "Το email δεν φαίνεται σωστό. Έλεγξέ το και στείλε ξανά.",
        phone: "Το τηλέφωνο δεν φαίνεται σωστό. Γράψε το με 10 ψηφία, π.χ. 69xxxxxxxx.",
        topic: "Διάλεξε θέμα.",
        message: "Γράψε μας με δυο λόγια τι χρειάζεσαι.",
      };
      setError(msg[data.error ?? ""] ?? "Δεν στάλθηκε. Όσα έγραψες μένουν στη φόρμα: δοκίμασε ξανά σε λίγο.");
      setState("error");
    } catch {
      setError("Δεν υπάρχει σύνδεση. Έλεγξε το internet και στείλε ξανά. Όσα έγραψες μένουν στη φόρμα.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="max-w-xl border-l-[6px] border-dot pl-6">
        <h3 className="text-3xl font-black">Λάβαμε το μήνυμά σου</h3>
        <p className="mt-2">
          <Lines>{`Ευχαριστώ για την επικοινωνία. Σου ήρθε κι ένα email, για να το έχεις. Μέσα σε 2 εργάσιμες ημέρες θα σε καλέσει άνθρωπος του γραφείου μας, σε ώρες γραφείου (09:15–16:45).`}</Lines>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="max-w-2xl space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Όνομα
          </label>
          <input id={`${id}-name`} name="name" required autoComplete="name" className={input} />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>
            Τηλέφωνο
          </label>
          <input id={`${id}-phone`} name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={input} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-email`} className={label}>
            Email
          </label>
          <input id={`${id}-email`} name="email" type="email" required autoComplete="email" inputMode="email" className={input} />
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-topic`} className={label}>
          Θέμα
        </label>
        <select id={`${id}-topic`} name="topic" required defaultValue="" className={input}>
          <option value="" disabled>
            Διάλεξε θέμα
          </option>
          {contactTopics.map((t) => (
            <option key={t.label} value={t.label}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={label}>
          Μήνυμα
        </label>
        <textarea id={`${id}-message`} name="message" required rows={5} maxLength={2000} className={input} />
        <p className="mt-1 text-sm text-pencil">Δυο λόγια αρκούν. Μη γράφεις ονόματα πελατών ή άλλων προσώπων.</p>
      </div>

      {/* honeypot για bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <label className="flex items-start gap-3 text-[0.95rem]">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 size-5 shrink-0 accent-dot"
        />
        <span>
          Συμφωνώ να αποθηκευτούν τα στοιχεία και το μήνυμά μου, μόνο για να μου απαντήσετε και να με καλέσετε. Μπορώ να
          ζητήσω διαγραφή όποτε θέλω.
        </span>
      </label>

      {state === "error" && (
        <p role="alert" className="font-bold text-dot">
          {error}
        </p>
      )}

      <div>
        <button
          type="submit"
          disabled={state === "sending"}
          className={`${buttonBase} bg-dot text-white hover:bg-dot-dark disabled:opacity-60`}
        >
          {state === "sending" ? "Στέλνεται…" : "Στείλε"}
        </button>
        <p className="mt-3 text-sm text-pencil">
          Τα στοιχεία αποθηκεύονται στο MailerLite. Δες την{" "}
          <Link href="/aporrito" className="underline underline-offset-4">
            πολιτική απορρήτου
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
