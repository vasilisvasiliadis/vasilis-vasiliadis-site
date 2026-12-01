import type { Metadata } from "next";
import { BusinessDetails } from "@/components/BusinessDetails";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/ui";
import { bookingUrl, business } from "@/lib/site";
import { Lines } from "@/components/Lines";

export const metadata: Metadata = {
  alternates: { canonical: "/epikoinonia" },
  title: "Επικοινωνία",
  description: "Για mentoring, στρατηγική, σεμινάρια ή ομιλίες.",
};


export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Επικοινωνία" title="Ας μιλήσουμε">
        <p>
          <Lines>Γράψε μου με δυο λόγια τι θέλεις να αλλάξει. Σου απαντάμε μέσα σε 2 εργάσιμες ημέρες. Εγώ και η ομάδα μου, όχι κάποιο AI.</Lines>
        </p>
      </PageHero>

      <section className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-5xl font-black">Γράψε μας</h2>
            <p className="mt-3 mb-8 max-w-prose text-lg">
              <Lines>{`Πες μας με δυο λόγια τι χρειάζεσαι. Θα σου έρθει αμέσως ένα email ότι το λάβαμε. Και μέσα σε 2 εργάσιμες ημέρες θα σε καλέσουμε, σε ώρες γραφείου.`}</Lines>
            </p>
            <ContactForm />
          </div>
          <aside>
            {bookingUrl && (
              <>
                <h2 className="text-3xl font-black">Ραντεβού</h2>
                <p className="mt-2">
                  <a href={bookingUrl} className="text-ink underline underline-offset-4">Κλείσε ραντεβού γνωριμίας</a>
                </p>
              </>
            )}
            <h2 className={`${bookingUrl ? "mt-10" : ""} text-3xl font-black`}>Στοιχεία</h2>
            <div className="legal mt-3">
              <BusinessDetails />
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
