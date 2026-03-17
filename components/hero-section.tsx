export function HeroSection() {
  return (
    <section className="py-10 md:py-14 lg:py-18 bg-background">
      <div className="container mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-balance leading-tight text-center lg:text-left">
              Projectburo Zo! zet projecten in beweging met teams die zelf het verschil maken.
            </h1>

            <blockquote className="text-lg sm:text-xl text-muted-foreground text-pretty leading-relaxed text-center lg:text-left italic border-l-4 border-primary pl-6">
              "Met mensgerichte begeleiding op de werkvloer zorgen we dat interne teams zélf slagen — duurzaam,
              praktisch en met blijvende impact."
            </blockquote>

            <div className="pt-4 space-y-3 flex flex-col items-center lg:items-start relative z-10 pointer-events-auto">
              <a
                href="/contact"
                aria-label="Ga naar de contactpagina — koffie met Heidi plannen"
                className="inline-flex items-center justify-center px-8 py-4 min-h-[48px] bg-primary text-white font-medium rounded-lg transition-colors duration-200 hover:bg-primary/90 active:bg-primary/80 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background text-base sm:text-lg"
              >
                Koffie met Heidi?
              </a>
              <p className="text-sm text-muted-foreground text-center lg:text-left">
                Of bel direct:{" "}
                <a
                  href="tel:+31642238286"
                  className="underline text-primary hover:text-primary/80 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 transition-colors duration-200"
                >
                  06 4223 8286
                </a>
              </p>
            </div>
          </div>

          <div className="lg:order-last">
            <div className="relative z-0 pointer-events-none">
              <img
                src="/team-collaboration-meeting-diverse-professionals-w.jpg"
                alt="Team van professionals die samenwerken aan een project"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
