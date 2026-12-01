import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import Link from "next/link";
import { ButtonLink, Container } from "@/components/ui";
import { socials } from "@/lib/site";
import { Lines } from "@/components/Lines";

export const metadata: Metadata = {
  alternates: { canonical: "/poios-eimai" },
  title: "Ποιος είμαι",
  description:
    "Ο Βασίλης Βασιλειάδης: σύμβουλος επιχειρήσεων, λογιστής-φοροτεχνικός Α΄ τάξης, ιδρυτής της Count OnMe και της Billow, τραγουδοποιός, πατέρας τριών αγοριών.",
};

const jobs = ["Σερβιτόρος", "Διανομέας", "Πωλητής", "Μεσίτης"];

/** `url`: σύνδεσμος στη σελίδα της εταιρείας. Χωρίς url δεν εμφανίζεται σύνδεσμος. */
type Venture = { name: string; text: string; url?: string; logo?: { src: string; w: number; h: number } };
const ventures: Venture[] = [
  { name: "Count OnMe", text: "Το boutique λογιστικό γραφείο μου. Και ναι, δεν είμαστε για όλους.", url: "https://www.countonme.gr", logo: { src: "/brand/countonme-logo.webp", w: 900, h: 124 } },
  { name: "Billow", text: "Διαχείριση πάγιων δαπανών: ρεύμα, τηλεφωνία, internet, ασφάλειες.", url: "https://billow.gr" },
  { name: "Βασίλης Βασιλειάδης", text: "Mentoring, στρατηγική και εκπαίδευση για όσους έχουν επιχείρηση.", url: "/" },
  { name: "Song on me Records", text: "Η δική μου καλλιτεχνική στέγη." },
];

function Chapter({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14 first:mt-0">
      <h2 className="text-4xl font-black sm:text-5xl">{title}</h2>
      <div className="mt-4 space-y-4 text-lg">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero kicker="Η ιστορία μου" title="Αποτυχημένος">
        <p><Lines>{`Είμαι ο Βασίλης Βασιλειάδης. Οι φίλοι με φωνάζουν Bill, γι’ αυτό η μέθοδος λέγεται έτσι. Δεν θα ξεκινήσω με τίτλους. Θα ξεκινήσω με μια λέξη.`}</Lines></p>
      </PageHero>

      <article className="py-16 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_20rem] lg:gap-20">
          <div className="max-w-2xl">
            <Chapter title="Τα 4 χιλιόμετρα">
              <p><Lines>{`Σπούδασα Οικονομικά στο Πανεπιστήμιο Μακεδονίας. Το πτυχίο το πήρα σε πεντέμισι χρόνια. Και όχι, δεν έπινα καφέδες όλη μέρα. Δούλευα συνέχεια.`}</Lines></p>
              <p className="font-display text-3xl text-pencil">
                {jobs.map((j) => (
                  <span key={j} className="block">
                    {j}
                  </span>
                ))}
              </p>
              <p><Lines>{`Αμέτρητες φορές γύριζα με τα πόδια από τη σχολή στο σπίτι. Πάνω από 4 χιλιόμετρα, για να γλιτώσω το εισιτήριο. Εκεί έμαθα κάτι που δεν το λένε στα αμφιθέατρα: η θεωρία είναι ωραία, αλλά η πραγματική οικονομία θέλει μυαλό και αντοχές.`}</Lines></p>
            </Chapter>

            <Chapter title="«Κατεβάστε με στο δίκτυο»">
              <p><Lines>{`Στα 25 μου, μετά από πέντε χρόνια στο real estate, ήμουν «Περιφερειακός Σύμβουλος Ανάπτυξης Βορείου Ελλάδος» σε τράπεζα. Ήρθε η κρίση στα στεγαστικά και ζήτησα κάτι που όλοι το είπαν τρέλα: να με στείλουν στο δίκτυο.`}</Lines></p>
              <p><Lines>{`Πόνεσε. Έναν χρόνο μετά, οι περισσότεροι παλιοί συνάδελφοι είχαν φύγει. Εγώ έμεινα. Πέρασα από όλα τα πόστα και έγινα Υπεύθυνος Πράσινης Τραπεζικής στον νομό μου. Και τότε παραιτήθηκα. Δεν ήθελα ταβάνια.`}</Lines></p>
            </Chapter>

            <Chapter title="Το μεγάλο μου λάθος">
              <p><Lines>{`Με τρία πολύ μικρά αγόρια στο σπίτι, έφυγα για το εξωτερικό. Τα μέτρησα όλα με νούμερα: μισθούς, ανεργία, ΑΕΠ. Ξέχασα όσα δεν μετριούνται. Τη λησμονιά και την απουσία των δικών σου ανθρώπων δεν τη μετράς. Μόνο την πληρώνεις.`}</Lines></p>
              <p><Lines>{`Μέσα σε έναν χρόνο γύρισα. Με το μάθημα στην τσέπη. Και με μια λέξη στο κεφάλι: αποτυχημένος.`}</Lines></p>
            </Chapter>

            <Chapter title="Ξανά από το μηδέν">
              <p><Lines>{`Μια φίλη μού είπε: «Βάλε όλη σου τη δύναμη να ξεκολλήσεις τη ρόδα από τη λάσπη. Μόλις ξεκολλήσει, θα έρθει η ώρα να φέρεις κι άλλους να την κρατάνε.»`}</Lines></p>
              <p><Lines>{`Ξεκίνησα μόνος, με ένα ταλαιπωρημένο PC στο σπίτι και μια υπόσχεση: καμία έκπτωση από ανάγκη. Σεβάστηκα τη δουλειά μου. Και περίμενα να τη σεβαστεί και η αγορά.`}</Lines></p>
            </Chapter>

            <section className="mt-14 border-y-2 border-ink py-8">
              <h2 className="sr-only">Η εξίσωσή μου</h2>
              <p className="font-display text-4xl leading-tight font-black sm:text-5xl">
                Επιτυχία = Αποτυχία + Πίστη + Επιμονή + Σκληρή δουλειά
              </p>
              <p className="mt-3 text-pencil"><Lines>{`Η αποτυχία είναι το πρώτο συνθετικό. Δεν τη θέλει κανείς. Όλοι όμως περνάμε από εκεί.`}</Lines></p>
            </section>

            <Chapter title="Γιατί σου τα λέω">
              <p><Lines>{`Για να ξέρεις με ποιον μιλάς. Ξέρω πώς είναι να δουλεύεις 12 και 14 ώρες. Να κοιτάς τα παιδιά σου να κοιμούνται. Και να έχεις κόμπο στο στομάχι πριν από τις πληρωμές, κάθε μήνα.`}</Lines></p>
              <p><Lines>{`Δεν ήρθα να σε χαϊδέψω. Ήρθα να γίνω ο καθρέφτης σου. Μόνο η αλήθεια ξεκολλάει τη ρόδα. Και η αλήθεια ξεκινάει από ένα νούμερο.`}</Lines></p>
            </Chapter>
          </div>

          <aside className="lg:pt-2">
            <h2 className="mt-8 text-3xl font-black">Σήμερα</h2>
            <p className="mt-2 text-pencil">
              <span className="block">Σύμβουλος επιχειρήσεων, <span className="whitespace-nowrap">λογιστής-φοροτεχνικός Α΄ τάξης</span>.</span>
              <span className="block">Και πάνω από όλα, πατέρας τριών αγοριών.</span>
            </p>
            <ul className="mt-5 space-y-4">
              {ventures.map((v) => (
                <li key={v.name}>
                  <p className="font-display text-xl font-bold text-ink">
                    {(() => {
                      const label = v.logo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={v.logo.src} alt={v.name} width={v.logo.w} height={v.logo.h} className="h-auto w-56 max-w-full" />
                      ) : (
                        v.name
                      );
                      const cls = v.logo ? "inline-block" : "underline underline-offset-4 hover:text-dot";
                      if (!v.url) return label;
                      return v.url.startsWith("/") ? (
                        <Link href={v.url} className={cls}>{label}</Link>
                      ) : (
                        <a href={v.url} rel="noopener" className={cls}>{label}</a>
                      );
                    })()}
                  </p>
                  <p className="text-[0.95rem]">{v.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.95rem] text-pencil">
              Διαλέγουμε τους πελάτες μας και δουλεύουμε κυρίως με συστάσεις.
            </p>
            <h2 className="mt-8 text-3xl font-black">Βίντεο</h2>
            <ul className="mt-2 space-y-1">
              {socials.map((x) => (
                <li key={x.name}>
                  <a href={x.url} rel="noopener" className="text-ink underline underline-offset-4">
                    {x.name} {x.handle}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </article>

      <section className="grid-paper border-t border-rule py-16">
        <Container>
          <h2 className="max-w-3xl text-5xl font-black">Ξεκίνα από ένα νούμερο</h2>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/billscore">Κάνε το Bill Score</ButtonLink>
            <ButtonLink href="/apotyximenos" variant="line">
              Όλη η ιστορία: δωρεάν e-book
            </ButtonLink>
            <ButtonLink href="/mentoring" variant="line">
              Δούλεψε μαζί μου
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
