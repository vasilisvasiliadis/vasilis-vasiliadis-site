import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ButtonLink, Container } from "@/components/ui";
import { productDetails } from "@/lib/content";
import { TierCards } from "@/components/TierCards";
import { WaitlistForm } from "@/components/WaitlistForm";
import { products, site, tiers, introPriceUntil } from "@/lib/site";
import { Lines } from "@/components/Lines";

export const metadata: Metadata = {
  alternates: { canonical: "/paketo-bill" },
  title: "Η μέθοδος Bill · βιβλίο και εργαλεία",
  description: "Βιβλίο, Workbook, Excel και AI Prompts της μεθόδου Bill. Ένα σύστημα, τέσσερα εργαλεία.",
  openGraph: {
    type: "website",
    locale: "el_GR",
    siteName: site.name,
    title: `Η μέθοδος Bill · ${site.name}`,
    description: "Βιβλίο, Workbook, Excel και AI Prompts της μεθόδου Bill. Ένα σύστημα, τέσσερα εργαλεία.",
    images: [{ url: products[0].cover, width: products[0].coverW, height: products[0].coverH, alt: "Η μέθοδος Bill" }],
  },
};

const availability: Record<string, string> = {
  vivlio: "Σε όλα τα επίπεδα",
  workbook: "Από το 2ο επίπεδο",
  excel: "Στο επίπεδο «Ολόκληρη η μέθοδος»",
  prompts: "Δώρο στο επίπεδο «Ολόκληρη η μέθοδος»",
};

const faq = [
  {
    q: "Σε τι μορφή είναι τα αρχεία;",
    a: "Το βιβλίο και το Workbook είναι PDF. Το Workbook τυπώνεται σε Α4, για να γράφεις με μολύβι. Το Excel είναι αρχείο .xlsx. Τα AI Prompts είναι έτοιμα κείμενα για αντιγραφή.",
  },
  {
    q: "Πότε τα παίρνω;",
    a: "Αμέσως μετά την πληρωμή. Σου έρχεται email με σύνδεσμο λήψης.",
  },
  {
    q: "Παίρνω απόδειξη ή τιμολόγιο;",
    a: "Ναι. Την πληρωμή τη διαχειρίζεται ο πάροχος πληρωμών μας, που εκδίδει και το παραστατικό. Ο ΦΠΑ περιλαμβάνεται στην τιμή.",
  },
  {
    q: "Μέχρι πότε ισχύει η τιμή γνωριμίας;",
    a: `Έως ${introPriceUntil}. Μετά ισχύουν οι κανονικές τιμές που βλέπεις κάτω από κάθε πακέτο.`,
  },
  {
    q: "Αν δεν μου ταιριάξει, παίρνω πίσω τα χρήματα;",
    a: "Τα αρχεία είναι ψηφιακά και τα κατεβάζεις αμέσως, γι' αυτό δεν επιστρέφονται. Αν κάποιο αρχείο δεν ανοίγει, γράψε μου και σου στέλνω σωστό αντίγραφο. Όλα αναλυτικά στην πολιτική επιστροφών.",
  },
  {
    q: "Είναι για μένα, αν μόλις ξεκινάω;",
    a: "Ναι. Η μέθοδος έχει δύο διαδρομές: για όσους ξεκινούν και για όσους έχουν ήδη επιχείρηση. Αν δεν είσαι σίγουρος, κάνε πρώτα το Bill Score, είναι δωρεάν.",
  },
  {
    q: "Αντικαθιστά τον λογιστή μου;",
    a: "Όχι. Σε μαθαίνει να διαβάζεις τα δικά σου νούμερα και να παίρνεις αποφάσεις. Τα λογιστικά και τα φορολογικά μένουν στον λογιστή σου.",
  },
];

export default function PackagePage() {
  const open = tiers.some((t) => t.checkoutUrl);
  return (
    <>
      <PageHero kicker="Η μέθοδος Bill" title="Ένα σύστημα, τέσσερα εργαλεία">
        <p><Lines>{`Με το βιβλίο μόνο, καταλαβαίνεις τη μέθοδο. Για να αλλάξει όμως κάτι στην επιχείρησή σου, θέλει πράξη. Το Workbook, το Excel και τα Prompts είναι η πράξη.`}</Lines></p>
      </PageHero>

      <section className="py-16 lg:py-24">
        <Container>
          <ul className="divide-y divide-rule border-y border-rule">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/paketo-bill/${p.slug}`} className="group grid items-center gap-6 py-8 sm:grid-cols-[12rem_1fr_auto]">
                  <Image
                    src={p.cover}
                    alt={`Εξώφυλλο: ${p.name}`}
                    width={p.coverW}
                    height={p.coverH}
                    sizes="192px"
                    className="w-40 border border-rule sm:w-48"
                  />
                  <div>
                    <p className="text-sm text-pencil">{p.kind}, {productDetails[p.slug].format}</p>
                    <h2 className="text-4xl font-black group-hover:text-dot">{p.name}</h2>
                    <p className="mt-2 max-w-prose">{p.line}</p>
                  </div>
                  <p className="font-display text-xl text-ink sm:text-right">{availability[p.slug]}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="epipeda" className="grid-paper scroll-mt-20 border-t border-rule py-16 lg:py-24" aria-labelledby="tiers-title">
        <Container>
          <h2 id="tiers-title" className="text-5xl font-black sm:text-6xl">
            Διάλεξε πόσο μακριά θα πας
          </h2>
          <p className="mt-4 max-w-prose text-lg">
            Ξεκίνα από το βιβλίο. Πρόσθεσε το Workbook, για να γράφεις. Ή πάρε ολόκληρη τη μέθοδο, με το Excel και τα AI Prompts δώρο.
          </p>
          <div className="mt-10">
            <TierCards />
          </div>
        </Container>
      </section>

      <section className="border-t border-rule py-16 lg:py-24" aria-labelledby="faq-title">
        <Container className="max-w-3xl">
          <h2 id="faq-title" className="text-5xl font-black">
            Συχνές ερωτήσεις
          </h2>
          <div className="mt-8">
            {faq.map((f) => (
              <details key={f.q} className="group border-t border-rule py-4 last:border-b">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-2xl font-bold text-ink">
                  {f.q}
                  <span aria-hidden="true" className="mt-1 text-dot transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-prose text-lg">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {!open && (
        <section id="lista" className="scroll-mt-20 border-t border-rule py-16 lg:py-24" aria-labelledby="lista-title">
          <Container className="grid items-start gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 id="lista-title" className="text-5xl font-black">
                Άνοιγμα σύντομα
              </h2>
              <p className="mt-4 max-w-prose text-lg"><Lines>{`Άφησε το email σου και θα σε ειδοποιήσω μία φορά, μόλις ανοίξουν οι πωλήσεις. Μέχρι τότε, ξεκίνα δωρεάν από το Bill Score.`}</Lines></p>
              <div className="mt-6">
                <ButtonLink href="/billscore" variant="line">
                  Κάνε το Bill Score
                </ButtonLink>
              </div>
            </div>
            <WaitlistForm interest="paketo-bill" />
          </Container>
        </section>
      )}
    </>
  );
}
