import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main id="main" role="main" className="flex-1 flex items-center justify-center">
        <div className="max-w-[720px] mx-auto px-8 py-12 sm:px-12 sm:py-16 text-center space-y-8">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-foreground">Pagina niet gevonden (404)</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              De pagina die je zocht bestaat niet (meer). Hieronder vind je snelle opties om verder te gaan.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
            >
              ← Terug naar home
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
            >
              Koffie met Heidi?
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-secondary text-secondary-foreground font-medium rounded-md hover:bg-secondary/80 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 transition-colors"
            >
              Naar het blog
            </Link>
          </div>

          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="site-search" className="text-base font-medium text-foreground">
                Zoek op de site
              </Label>
              <div className="flex gap-2 max-w-md mx-auto">
                <Input
                  id="site-search"
                  type="search"
                  placeholder="Zoekterm"
                  className="flex-1 min-h-[48px] focus:ring-2 focus:ring-primary focus:ring-offset-2"
                />
                <Button
                  type="button"
                  size="icon"
                  className="min-h-[48px] min-w-[48px] focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="Zoeken"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
