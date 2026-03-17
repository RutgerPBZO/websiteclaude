import Link from "next/link"
import Image from "next/image"

interface BlogkaartProps {
  image: string
  alt: string
  category: string
  readTime: string
  title: string
  excerpt: string
  slug: string
}

export function Blogkaart({ image, alt, category, readTime, title, excerpt, slug }: BlogkaartProps) {
  return (
    <article className="group flex min-h-[420px] flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      {/* Image */}
      <div className="relative aspect-video overflow-hidden rounded-t-lg">
        <Image
          src={image || "/placeholder.svg"}
          alt={alt}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Meta */}
        <p className="mb-3 text-sm text-muted-foreground">
          {category} • {readTime}
        </p>

        {/* Title */}
        <h3 className="mb-3 text-xl font-semibold text-foreground line-clamp-2">{title}</h3>

        {/* Excerpt */}
        <p className="mb-6 flex-1 text-muted-foreground leading-relaxed">{excerpt}</p>

        {/* Footer with Link */}
        <div className="mt-auto">
          <Link
            href={slug}
            className="inline-flex items-center text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            aria-label={`Lees artikel: ${title}`}
          >
            Lees artikel →
          </Link>
        </div>
      </div>
    </article>
  )
}
