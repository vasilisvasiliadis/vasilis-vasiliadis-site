import type { Metadata } from "next";
import { MentoringForm } from "@/components/MentoringForm";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, Container, Dot } from "@/components/ui";
import { services } from "@/lib/services";
import { Lines } from "@/components/Lines";

const s = services.mentoring;
const cycle = s.offers[0];

export const metadata: Metadata = {
  title: "Mentoring 1 προς 1",
  description:
    "Κύκλος 90 ημερών, ένας προς έναν, πάνω στα δικά σου νούμερα. Δουλεύω με λίγους επιχειρηματίες κάθε φορά.",
  alternates: { canonical: "/mentoring" },
};

const steps = [
  { verb: "Μέτρα", text: "Κάνεις το Bill Score." },
  { verb: "Γράψε μου", text: "Μου λες για την επιχείρησή σου, με πέντε ερωτήσεις." },
  { verb: "Ραντεβού", text: "Σου έρχεται αμέσως ένα email ότι την έλαβα. Μέσα σε 2 εργάσιμες ημέρες σε καλεί το γραφείο μας, για να κλείσουμε ραντεβού γνωριμίας 15 λεπτών." },
];

const terms = [
  {
    k: "Μηνύματα",
    v: "Ένα κανάλι, που το ορίζουμε στην πρώτη συνάντηση. Έως 3 μηνύματα την εβδομάδα (ένα φωνητικό έως 3 λεπτά μετράει για ένα). Απαντώ μέσα σε 2 εργάσιμες ημέρες, 09:15–16:45. Για κάτι επείγον κλείνουμε έκτακτη συνεδρία.",
  },
  {
    k: "Ακύρωση ή αλλαγή ώρας",
    v: "Ειδοποιείς έως 24 ώρες πριν. Αλλιώς η συνάντηση μετράει ως πραγματοποιημένη. Κάθε συνάντηση μετακινείται μία φορά, μέσα στις 90 ημέρες.",
  },
  {
    k: "Πληρωμή",
    v: "Εφάπαξ πριν από την πρώτη συνάντηση, ή σε 3 μηνιαίες δόσεις με την πρώτη πριν από την πρώτη συνάντηση. Εκδίδεται παραστατικό.",
  },
  {
    k: "Επιστροφή χρημάτων",
    v: "Αν μετά την πρώτη συνάντηση δεις ότι δεν ταιριάζουμε, μου το λες πριν από τη δεύτερη και σου επιστρέφω ό,τι πλήρωσες, μείον την αξία της πρώτης (150 € + ΦΠΑ).",
  },
  {
    k: "Εμπιστευτικότητα",
    v: "Ό,τι λέμε μένει μεταξύ μας. Καμία συνάντηση δεν ηχογραφείται χωρίς τη συμφωνία σου.",
  },
  {
    k: "Τι δεν είναι",
    v: "Δεν είναι λογιστική, φορολογική, νομική ή επενδυτική συμβουλή και δεν περιλαμβάνει τήρηση βιβλίων. Οι αποφάσεις και η εφαρμογή τους μένουν σε σένα.",
  },
];

export default function MentoringPage() {
  return (
    <>
      <PageHero kicker="Για επιχειρηματίες" title="Mentoring 1 προς 1">
        <p className="mb-5 font-display text-3xl leading-tight font-black text-ink sm:text-4xl">
          90 ημέρες, ένας πυλώνας, τρεις στόχοι και νέα μέτρηση του Bill{" "}Score στο τέλος.
        </p>
        <p><Lines>{`Δουλεύω με λίγους επιχειρηματίες κάθε φορά, γιατί δουλεύουμε πάνω στα δικά σου νούμερα. Δεν ήρθα να σε χαϊδέψω. Ήρθα να γίνω ο καθρέφτης σου.`}</Lines></p>
      </PageHero>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="text-5xl font-black">Για σένα, αν</h2>
            <ul className="mt-6 space-y-4 text-lg">
              {s.forWhom.map((f) => (
                <li key={f} className="flex gap-4">
                  <Dot className="mt-2.5 shrink-0 text-[1.6rem]" />
                  {f}
                </li>
              ))}
            </ul>
            <h2 className="mt-12 text-4xl font-black">Δεν είναι για σένα, αν</h2>
            <p className="mt-4 text-lg">Ψάχνεις έτοιμη λύση χωρίς δουλειά ή την πιο φτηνή επιλογή.</p>
          </div>

          <article className="border-y border-rule py-8">
            <h2 className="text-4xl font-black">Κύκλος 90 ημερών</h2>
            <p className="mt-1 text-pencil">{cycle.format}</p>
            <ul className="mt-4 list-disc space-y-1 pl-5">
              {cycle.includes.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <p className="mt-6 font-display text-4xl leading-tight font-black text-ink">
              1.290 € <span className="text-xl font-bold text-pencil">+ ΦΠΑ</span>
            </p>
            <p className="mt-1 text-pencil">ή 3 δόσεις των 450 € + ΦΠΑ, μία στην αρχή κάθε μήνα</p>
            <p className="mt-4 text-pencil">Μία συνεδρία στρατηγικής (60 λεπτά, για ένα συγκεκριμένο πρόβλημα): 150 € + ΦΠΑ.</p>
            <p className="mt-6 font-display text-2xl leading-tight font-bold text-ink">
              <Lines>{`Ξεκινάμε μόνο αν στη γνωριμία δούμε ότι ταιριάζουμε. Το mentoring είναι επένδυση, όχι έξοδο.`}</Lines>
            </p>
          </article>
        </Container>
      </section>

      <section className="border-t border-rule py-16 lg:py-24" aria-labelledby="terms-title">
        <Container className="max-w-3xl">
          <h2 id="terms-title" className="text-4xl font-black">
            Όροι συνεργασίας
          </h2>
          <dl className="mt-8 space-y-6 text-lg">
            {terms.map((t) => (
              <div key={t.k} className="border-t border-rule pt-4">
                <dt className="font-display text-xl font-bold text-ink">{t.k}</dt>
                <dd className="mt-1">{t.v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="grid-paper border-t border-rule py-16 lg:py-24" aria-labelledby="steps-title">
        <Container>
          <h2 id="steps-title" className="text-5xl font-black">
            Πώς ξεκινάμε
          </h2>
          <ol className="mt-10 grid gap-10 sm:grid-cols-3">
            {steps.map((st, i) => (
              <li key={st.verb}>
                <p className="font-display text-xl font-bold text-dot">{i + 1}</p>
                <h3 className="mt-1 text-4xl font-black">{st.verb}</h3>
                <p className="mt-2">{st.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <ButtonLink href="/billscore" variant="line">
              Κάνε το Bill{" "}Score
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section id="gnorimia" className="scroll-mt-20 border-t border-rule py-16 lg:py-24" aria-labelledby="form-title">
        <Container>
          <h2 id="form-title" className="text-5xl font-black">
            Πες μου για την επιχείρησή σου
          </h2>
          <p className="mt-4 mb-10 max-w-prose text-lg"><Lines>{`Πέντε ερωτήσεις. Γράψε όπως μιλάς, χωρίς να στολίσεις τίποτα.`}</Lines></p>
          <MentoringForm />
        </Container>
      </section>
    </>
  );
}
