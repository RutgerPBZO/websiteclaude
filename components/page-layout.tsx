import type React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

interface PageLayoutProps {
  title: string
  children?: React.ReactNode
}

export function PageLayout({ title, children }: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:px-8">
          <h1 className="text-4xl font-medium text-primary mb-8 text-balance">{title}</h1>

          {children && <div className="prose prose-lg max-w-none text-gray-600 mb-12">{children}</div>}

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 rounded-md px-2 py-1"
          >
            ← Terug naar home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
