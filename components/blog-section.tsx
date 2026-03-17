import Image from "next/image"
import Link from "next/link"

export function BlogSection() {
  const blogPosts = [
    {
      id: 1,
      image: "/heidi-verschoor-quote-wil-je-snel.jpeg",
      category: "Mensgericht",
      readTime: "5 min",
      title: "Eerst meenemen, dan versnellen",
      intro:
        "Begin met mensen meenemen: verhelder het doel, luister wat zij nodig hebben en zet de eerste haalbare stap — zo ontstaan draagvlak, beweging en uiteindelijk meer tempo.",
      link: "/blog/eerst-meenemen-dan-versnellen",
    },
    {
      id: 2,
      image: "/close-up-roadmap-kanban-board-planning-proces.jpg",
      category: "Proceskracht",
      readTime: "5 min",
      title: "Procesgarantie in de praktijk",
      intro: "Grip met playbook, monitoring en duidelijke go/no-go momenten — zodat bijsturen normaal wordt.",
      link: "/blog/procesgarantie-in-de-praktijk",
    },
    {
      id: 3,
      image: "/wijk-energieproject-zonnepanelen-mensen-samenwerki.jpg",
      category: "Impact",
      readTime: "6 min",
      title: "Draagvlak in de energietransitie",
      intro: "Van praten naar doen: inclusieve stappen die zorgen voor eigenaarschap en blijvende impact.",
      link: "/blog/draagvlak-energietransitie",
    },
  ]

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-background">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-medium text-primary mb-4 text-balance">Uit ons blog</h2>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-[repeat(2,1fr)] lg:grid-cols-[repeat(3,1fr)] gap-6 md:gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden min-h-[400px] flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1 motion-reduce:hover:transform-none focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={
                    post.id === 1
                      ? "Heidi Verschoor met de boodschap: als er vertrouwen is, kun je tempo maken."
                      : `Afbeelding bij artikel: ${post.title}`
                  }
                  fill
                  className={`transition-transform duration-300 group-hover:scale-105 motion-reduce:group-hover:transform-none ${
                    post.id === 1 ? "object-contain object-center bg-gray-50" : "object-cover"
                  }`}
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                {/* Meta */}
                <div className="text-sm text-gray-600 mb-3">
                  <span className="font-medium text-primary">{post.category}</span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-primary transition-colors duration-200">
                  {post.title}
                </h3>

                {/* Intro */}
                <p className="text-gray-700 leading-relaxed mb-6 flex-1">{post.intro}</p>

                {/* Footer Link */}
                <div className="mt-auto">
                  <Link
                    href={post.link}
                    className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm"
                    aria-label={`Lees het volledige artikel: ${post.title}`}
                  >
                    Lees artikel
                    <svg
                      className="ml-2 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:group-hover:transform-none"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
