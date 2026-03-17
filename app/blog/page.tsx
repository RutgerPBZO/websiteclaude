import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Blogkaart } from "@/components/blogkaart"

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      image: "/team-in-overleg-rond-whiteboard-authentiek-kantoor.jpg",
      alt: "Teamoverleg bij het plannen van de eerste stap.",
      meta: "Mensgericht • 5 min",
      title: "Eerst meenemen, dan versnellen",
      intro:
        "Begin met mensen meenemen: verhelder het doel en zet de eerste haalbare stap — zo ontstaan draagvlak, beweging en uiteindelijk meer tempo.",
      slug: "/blog/eerst-meenemen-dan-versnellen",
    },
    {
      id: 2,
      image: "/close-up-roadmap-kanban-board-planning-proces.jpg",
      alt: "Roadmap met mijlpalen en go/no-go momenten.",
      meta: "Proceskracht • 5 min",
      title: "Procesgarantie in de praktijk",
      intro:
        "Grip met playbook, monitoring en heldere beslismomenten — zodat bijsturen normaal wordt in plaats van spannend.",
      slug: "/blog/procesgarantie-in-de-praktijk",
    },
    {
      id: 3,
      image: "/wijk-energieproject-zonnepanelen-mensen-samenwerki.jpg",
      alt: "Bewoners in gesprek over een energieproject.",
      meta: "Impact • 6 min",
      title: "Draagvlak in de energietransitie",
      intro:
        "Van praten naar doen: inclusieve stappen die zorgen voor eigenaarschap en blijvende impact bij bewoners en organisatie.",
      slug: "/blog/draagvlak-energietransitie",
    },
    {
      id: 4,
      image: "/placeholder-8ls86.png",
      alt: "Teamreflectie met post-its tijdens een retro.",
      meta: "Mensgericht • 4 min",
      title: "De kracht van kleine stappen",
      intro:
        "Waarom kleine, logische aanpassingen vaak sneller tot grote resultaten leiden dan big-bang veranderingen.",
      slug: "/blog/kracht-van-kleine-stappen",
    },
    {
      id: 5,
      image: "/placeholder-22bb7.png",
      alt: "Projectdashboard met voortgangsgrafieken.",
      meta: "Proceskracht • 4 min",
      title: "Monitoren zonder micromanagen",
      intro: "Hoe je met een licht dashboard stuurt op resultaat en het team eigenaarschap laat houden.",
      slug: "/blog/monitoren-zonder-micromanagen",
    },
    {
      id: 6,
      image: "/placeholder-taayv.png",
      alt: "Stakeholdersessie met diverse deelnemers.",
      meta: "Co-creatie • 5 min",
      title: "Co-creatie die wél werkt",
      intro: "Praktische werkvormen die spanning verlagen en leiden tot besluiten waar mensen achter staan.",
      slug: "/blog/co-creatie-die-wel-werkt",
    },
    {
      id: 7,
      image: "/placeholder-m44em.png",
      alt: "Zonnepanelen op een schooldak met leerlingen.",
      meta: "Duurzaamheid • 5 min",
      title: "Projectmanagement in de energietransitie",
      intro: "Specifieke valkuilen en succesfactoren bij energieprojecten — van vergunning tot gedrag.",
      slug: "/blog/projectmanagement-energietransitie",
    },
    {
      id: 8,
      image: "/placeholder-zorip.png",
      alt: "Team tekent samen een procesflow.",
      meta: "Operations • 4 min",
      title: "Van complex naar concreet",
      intro: "Vage vraagstukken vertalen naar tastbare stappen, zodat iedereen weet wat de volgende actie is.",
      slug: "/blog/van-complex-naar-concreet",
    },
    {
      id: 9,
      image: "/placeholder-greri.png",
      alt: "Mentor begeleidt een junior projectleider.",
      meta: "Leiderschap • 3 min",
      title: "Laat die junior starten",
      intro: "Waarom een junior projectleider aannemen slim is — mits je on-the-job begeleiding organiseert.",
      slug: "/blog/laat-die-junior-starten",
    },
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="container mx-auto max-w-6xl px-6 py-12 md:px-8 md:py-16">
          {/* Header & Intro */}
          <div className="mb-12 text-center">
            <h1 className="mb-6 text-4xl font-medium text-primary md:text-5xl">Blog</h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Kennis en praktijk uit projecten met mensgerichte begeleiding, procesgarantie en blijvende impact.
            </p>
          </div>

          {/* 
            EDITOR NOTITIE (niet zichtbaar op live):
            Blog toevoegen? 1) Kopieer 'Blogkaart – Patroon'. 2) Plak in grid. 3) Vul image, alt, category, readTime, title, excerpt, slug. Klaar.
          */}

          {/* Blog Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="group flex min-h-[420px] flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
              >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden rounded-t-lg">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.alt}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Meta */}
                  <p className="mb-3 text-sm text-muted-foreground">{post.meta}</p>

                  {/* Title */}
                  <h3 className="mb-3 text-xl font-semibold text-foreground line-clamp-2">{post.title}</h3>

                  {/* Intro */}
                  <p className="mb-6 flex-1 text-muted-foreground leading-relaxed">{post.intro}</p>

                  {/* Footer with Link */}
                  <div className="mt-auto">
                    <Link
                      href={post.slug}
                      className="inline-flex items-center text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                      aria-label={`Lees artikel: ${post.title}`}
                    >
                      Lees artikel →
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {/* Adding test instance of Blogkaart component */}
            <Blogkaart
              image="/test-blog-afbeelding.jpg"
              alt="Test afbeelding voor nieuwe blogkaart component"
              category="Test"
              readTime="3 min"
              title="Test Blogkaart Component"
              excerpt="Dit is een test van de nieuwe herbruikbare Blogkaart component met alle properties correct ingevuld."
              slug="/blog/test-blogkaart-component"
            />
          </div>

          {/* Pagination */}
          <div className="mt-12 flex justify-center">
            <nav className="flex items-center space-x-2" aria-label="Paginatie">
              <button
                disabled
                className="rounded-md px-4 py-2 text-sm text-muted-foreground cursor-not-allowed"
                aria-label="Vorige pagina"
              >
                Vorige
              </button>
              <button
                className="rounded-md bg-primary px-4 py-2 text-sm text-white"
                aria-current="page"
                aria-label="Pagina 1, huidige pagina"
              >
                1
              </button>
              <button
                className="rounded-md px-4 py-2 text-sm text-muted-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label="Ga naar pagina 2"
              >
                2
              </button>
              <button
                className="rounded-md px-4 py-2 text-sm text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label="Volgende pagina"
              >
                Volgende
              </button>
            </nav>
          </div>

          {/* SJABLOON SECTIE - ALLEEN VOOR REDACTEUREN */}
          <div className="mt-16 border-t border-border pt-12">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-medium text-muted-foreground mb-2">
                SJABLOON — niet publiceren (alleen voor redacteuren)
              </h2>
              <p className="text-sm text-muted-foreground">
                Kopieer deze kaart, plak in het grid hierboven en vul de velden in.
              </p>
            </div>

            {/* Template Card in Gray Container */}
            <div className="mx-auto max-w-md">
              <div className="rounded-lg border-2 border-dashed border-muted bg-muted/20 p-6">
                <div className="mb-4 text-center">
                  <span className="inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    Blogkaart – Patroon
                  </span>
                </div>

                {/* Template Blog Card */}
                <article className="group flex min-h-[420px] flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm">
                  {/* Image Section */}
                  <div className="relative aspect-video overflow-hidden rounded-t-lg bg-muted">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-xs font-medium text-muted-foreground mb-1">Image URL (of upload)</p>
                        <p className="text-sm text-muted-foreground bg-background px-2 py-1 rounded border">
                          /images/artikel-afbeelding.jpg
                        </p>
                      </div>
                    </div>
                    <div className="absolute top-2 left-2 text-xs bg-background px-2 py-1 rounded border">
                      <span className="font-medium text-muted-foreground">Alt-tekst:</span>
                      <br />
                      <span className="text-muted-foreground">Beschrijving van de afbeelding</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    {/* Meta */}
                    <div className="mb-3">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Categorie • Leestijd</p>
                      <div className="flex items-center gap-2">
                        <select className="text-sm border rounded px-2 py-1 bg-background">
                          <option>mensgericht</option>
                          <option>proceskracht</option>
                          <option>impact</option>
                          <option>duurzaamheid</option>
                          <option>co-creatie</option>
                        </select>
                        <span className="text-sm text-muted-foreground">•</span>
                        <input
                          type="text"
                          placeholder="4 min"
                          className="text-sm border rounded px-2 py-1 bg-background w-16"
                        />
                      </div>
                    </div>

                    {/* Title */}
                    <div className="mb-3">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Titel (max. 2 regels)</p>
                      <input
                        type="text"
                        placeholder="Vul hier de titel in"
                        className="w-full text-xl font-semibold text-foreground border rounded px-3 py-2 bg-background"
                      />
                    </div>

                    {/* Intro */}
                    <div className="mb-6 flex-1">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Intro (24–30 woorden)</p>
                      <textarea
                        placeholder="Korte introductie die de lezer nieuwsgierig maakt naar het volledige artikel..."
                        className="w-full h-20 text-muted-foreground leading-relaxed border rounded px-3 py-2 bg-background resize-none"
                      />
                    </div>

                    {/* Footer with Link */}
                    <div className="mt-auto">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Slug/Link</p>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder="/blog/artikel-slug"
                          className="flex-1 text-sm border rounded px-2 py-1 bg-background"
                        />
                        <span className="text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background text-sm">
                          Lees artikel →
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
