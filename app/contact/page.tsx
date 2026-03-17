import { PageLayout } from "@/components/page-layout"
import { Phone, Mail } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  return (
    <PageLayout title="Contact">
      <div className="max-w-4xl mx-auto px-8 py-12 space-y-12">
        {/* Header section */}
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-medium text-primary text-balance">Koffie met Heidi?</h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Laten we kennismaken over jouw project. Bel direct of stuur ons een e-mail — we komen dan snel bij je terug.
          </p>
        </div>

        <div className="text-center max-w-3xl mx-auto">
          <p className="text-base leading-relaxed text-foreground mb-6">
            Neem contact op voor een kennismaking met Projectburo Zo!. We helpen impactgedreven organisaties met
            mensgerichte projectbegeleiding in de energietransitie — met procesgarantie, eigenaarschap in je interne
            team en blijvende impact. Lees meer over{" "}
            <Link
              href="/wat-doen-wij"
              className="text-primary underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
            >
              onze aanpak
            </Link>{" "}
            of maak kennis met{" "}
            <Link
              href="/wie-zijn-wij"
              className="text-primary underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
            >
              wie wij zijn
            </Link>
            .
          </p>
        </div>

        {/* Action cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto items-stretch">
          {/* Call card */}
          <div className="bg-white border border-gray-200 rounded-lg p-8 flex flex-col shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-4 flex-grow">
              <div className="flex items-center gap-3">
                <Phone className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="text-xl font-medium text-primary">Bel direct</h3>
              </div>
              <p className="text-muted-foreground">Snel schakelen? Bel Heidi meteen.</p>
            </div>
            <div className="space-y-3 mt-6 flex-shrink-0">
              <a
                href="tel:+31642238286"
                aria-label="Bel Heidi direct"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 active:bg-primary/80 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors min-h-[48px] w-full"
              >
                Bel Heidi
              </a>
              <div className="text-center">
                <a
                  href="tel:+31642238286"
                  className="text-primary underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
                >
                  06 4223 8286
                </a>
              </div>
            </div>
          </div>

          {/* Email card */}
          <div className="bg-white border border-gray-200 rounded-lg p-8 flex flex-col shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-4 flex-grow">
              <div className="flex items-center gap-3">
                <Mail className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="text-xl font-medium text-primary">Mail ons</h3>
              </div>
              <p className="text-muted-foreground">Liever een bericht? We komen dan snel bij je terug.</p>
            </div>
            <div className="mt-6 flex-shrink-0 space-y-3">
              <a
                href="mailto:hallo@projectburozo.nl"
                aria-label="Stuur ons een e-mail"
                className="inline-flex items-center justify-center px-6 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent/90 active:bg-accent/80 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 transition-colors min-h-[48px] w-full"
              >
                Stuur e-mail
              </a>
              <div className="h-6"></div>
            </div>
          </div>
        </div>

        {/* Privacy disclaimer */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            We bewaren je gegevens alleen om contact op te nemen. Lees meer in onze{" "}
            <Link
              href="/privacy"
              className="text-primary underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
            >
              privacyverklaring
            </Link>
            .
          </p>
        </div>
      </div>
    </PageLayout>
  )
}
