"use client"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "Wat doen wij", href: "/wat-doen-wij" },
    { label: "Wie zijn wij", href: "/wie-zijn-wij" },
    { label: "Blog", href: "/blog" },
    { label: "Partners", href: "/partners" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-yellow-foreground/20 bg-yellow backdrop-blur supports-[backdrop-filter]:bg-yellow/95">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link href="/">
              <Image
                src="/images/logo-projectburo-zo.png"
                alt="Projectburo Zo!" // changed from ZO! to Zo!
                width={200}
                height={67}
                className="h-16 w-auto"
              />
            </Link>
          </div>

          <nav className="hidden md:flex flex-1 justify-center ml-16 mr-16">
            <div className="flex items-center space-x-10">
              {menuItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-yellow rounded-sm px-3 py-2 hover:underline hover:decoration-2 hover:underline-offset-4 ${
                      isActive
                        ? "text-primary font-semibold underline decoration-2 underline-offset-4"
                        : "text-yellow-foreground hover:text-primary"
                    }`}
                    {...(isActive && { "aria-current": "page" })}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>
          </nav>

          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-yellow-foreground hover:text-primary hover:bg-yellow-foreground/10 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-yellow"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">{isMenuOpen ? "Menu sluiten" : "Menu openen"}</span>
          </Button>
        </div>

        {isMenuOpen && (
          <div id="mobile-menu" className="md:hidden border-t border-yellow-foreground/20 bg-yellow backdrop-blur">
            <nav className="px-4 py-4 space-y-2">
              {menuItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`block py-3 px-4 text-base font-medium transition-colors rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-yellow hover:underline hover:decoration-2 hover:underline-offset-4 ${
                      isActive
                        ? "text-primary font-semibold underline decoration-2 underline-offset-4 bg-yellow-foreground/10"
                        : "text-yellow-foreground hover:text-primary hover:bg-yellow-foreground/10"
                    }`}
                    {...(isActive && { "aria-current": "page" })}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
