"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { buttonBase } from "./ui";

/**
 * Δωρεάν e-book: email + συγκατάθεση → /api/ebook (Worker → MailerLite).
 * Μετά την εγγραφή ανοίγει αμέσως η λήψη· το MailerLite στέλνει και αντίγραφο με email.
 */
export function EbookForm({ pdf }: { pdf: string }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!agree) {
      setError("Τσέκαρε το κουτάκι για να σου στείλω το βιβλίο.");
      setState("error");
      return;
    }
    setState("sending");
    setError("");
    const website = (new FormData(e.currentTarget).get("website") as string) ?? "";
    try {
      const res = await fetch("/api/ebook", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, consent: true, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setState("sent");
        return;
      }
      setError(
        data.error === "email"
          ? "Το email δεν φαίνεται σωστό. Έλεγξέ το και πάτησε ξανά."
          : "Η εγγραφή δεν ολοκληρώθηκε. Δοκίμασε ξανά σε λίγο.",
      );
      setState("error");
    } catch {
      setError("Δεν υπάρχει σύνδεση. Έλεγξε το internet και δοκίμασε ξανά.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="max-w-lg">
        <p className="border-l-[6px] border-dot pl-4 font-display text-xl font-bold text-ink">
          Έτοιμο.
          <br />
          Σου το έστειλα και στο email σου.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={pdf} download className={`${buttonBase} bg-dot text-white hover:bg-dot-dark`}>
            Κατέβασέ το τώρα (PDF)
          </a>
          <a
            href={pdf}
            target="_blank"
            rel="noopener"
            className={`${buttonBase} border-2 border-ink text-ink hover:bg-ink hover:text-white`}
          >
            Διάβασέ το online
          </a>
        </div>
        <p className="mt-3 text-sm text-pencil">Δεν το βλέπεις στα εισερχόμενα; Κοίτα και στις Προωθήσεις ή στα Ανεπιθύμητα.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="max-w-lg">
      <label htmlFor={`${id}-email`} className="block font-display text-lg font-bold text-ink">
        Το email σου
      </label>
      <div className="mt-1 flex flex-col gap-3 sm:flex-row">
        <input
          id={`${id}-email`}
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-h-12 flex-1 border-2 border-ink bg-white px-4 text-lg text-ink outline-none focus:border-dot"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className={`${buttonBase} bg-dot text-white hover:bg-dot-dark disabled:opacity-60`}
        >
          {state === "sending" ? "Στέλνεται…" : "Στείλ' το μου δωρεάν"}
        </button>
      </div>
      {/* honeypot για bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="mt-3 flex items-start gap-3 text-[0.95rem]">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-1 size-5 shrink-0 accent-dot"
        />
        <span>
          Στείλε μου το βιβλίο και λίγα ακόμα email από τον Βασίλη. Μπορώ να διαγραφώ με ένα κλικ.
        </span>
      </label>
      {state === "error" && (
        <p role="alert" className="mt-3 font-bold text-dot">
          {error}
        </p>
      )}
      <p className="mt-3 text-sm text-pencil">
        Το email αποθηκεύεται στο MailerLite. Δες την{" "}
        <Link href="/aporrito" className="underline underline-offset-4">
          πολιτική απορρήτου
        </Link>
        .
      </p>
    </form>
  );
}
