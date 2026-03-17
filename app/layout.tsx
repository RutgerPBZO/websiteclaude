import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Projectburo Zo! - Organiseren voor mens, organisatie en samenleving",
  description:
    "Projectburo Zo! helpt bij complexe maatschappelijke vraagstukken. We duiken in de kern van het probleem en bedenken oplossingen die echt werken — voor de mensen om wie het gaat, voor de samenleving, en voor de organisatie.",
  keywords: "projectbegeleiding, teamontwikkeling, organisatieverandering, projectmanagement, procesverbetering, mensgericht organiseren, energietransitie, wijkverbetering",
  authors: [{ name: "Projectburo Zo!" }],
  metadataBase: new URL("https://www.projectburozo.nl"),
  openGraph: {
    title: "Projectburo Zo! - Organiseren voor mens, organisatie en samenleving",
    description:
      "Projectburo Zo! helpt bij complexe maatschappelijke vraagstukken. We duiken in de kern van het probleem en bedenken oplossingen die echt werken.",
    url: "https://www.projectburozo.nl",
    siteName: "Projectburo Zo!",
    locale: "nl_NL",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="nl">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
