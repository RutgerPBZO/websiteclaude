import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-muted/20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 text-center">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              <a href="mailto:hallo@projectburozo.nl" className="hover:text-foreground transition-colors">
                hallo@projectburozo.nl
              </a>
            </p>
            <p className="text-sm text-muted-foreground">
              <a href="https://www.projectburozo.nl" className="hover:text-foreground transition-colors">
                www.projectburozo.nl
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">© 2025 Projectburo Zo! Alle rechten voorbehouden.</div>

          <nav className="flex gap-6">
            <Link
              href="/privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm px-1 py-1"
            >
              Privacy
            </Link>
            <Link
              href="/cookies"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm px-1 py-1"
            >
              Cookies
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
