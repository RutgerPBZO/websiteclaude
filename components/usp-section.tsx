import { Users, Compass, Sprout } from "lucide-react"

export function USPSection() {
  const usps = [
    {
      icon: Users,
      title: "Mensgerichte aanpak",
      description: "We bouwen draagvlak en eigenaarschap in je team.",
    },
    {
      icon: Compass,
      title: "Procesgarantie",
      description: "Playbook + monitoring voor grip en bijsturen.",
    },
    {
      icon: Sprout,
      title: "Blijvende impact",
      description: "Resultaten verankerd in de organisatie.",
    },
  ]

  return (
    <section className="border-t border-b border-gray-200 bg-gray-50/50">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-12 py-6 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-stretch items-stretch">
          {usps.map((usp, index) => {
            const IconComponent = usp.icon
            return (
              <div
                key={index}
                className="group cursor-pointer min-h-[180px] p-6 rounded-lg bg-white/80 hover:bg-white transition-colors duration-200 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 flex flex-col"
                tabIndex={0}
                role="article"
                aria-label={`${usp.title}: ${usp.description}`}
              >
                <div className="flex flex-col items-center text-center h-full">
                  <div className="flex-shrink-0 mb-4">
                    <IconComponent className="h-8 w-8 text-primary" aria-hidden="true" strokeWidth={1.5} />
                  </div>
                  <div className="flex-grow flex flex-col justify-center space-y-3">
                    <h3 className="text-lg font-semibold text-gray-900 leading-tight">{usp.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{usp.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
