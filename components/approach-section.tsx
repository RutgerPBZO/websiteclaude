import { Card, CardContent } from "@/components/ui/card"
import { Ear, Compass, Zap, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: Ear,
    title: "We luisteren",
    description: "Samen helder krijgen wat er nodig is en waar de kansen liggen.",
    color: "text-primary",
    bgColor: "bg-accent/10",
  },
  {
    icon: Compass,
    title: "We begeleiden",
    description: "On-the-job, met praktische tools en aandacht voor de menselijke kant.",
    color: "text-primary",
    bgColor: "bg-accent/10",
  },
  {
    icon: Zap,
    title: "We versterken",
    description: "Interne projectleiders en teams nemen eigenaarschap en groeien in hun rol.",
    color: "text-primary",
    bgColor: "bg-accent/10",
  },
  {
    icon: CheckCircle,
    title: "We borgen resultaat",
    description: "Met procesgarantie en focus op blijvende impact voor de organisatie.",
    color: "text-primary",
    bgColor: "bg-accent/10",
  },
]

export function ApproachSection() {
  return (
    <section id="aanpak" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-balance">Onze aanpak in jouw project</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Vier stappen die zorgen voor projecten met blijvende impact
          </p>
        </div>

        <div className="grid gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <Card
                key={index}
                className="border-0 shadow-sm hover:shadow-md transition-shadow focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
                tabIndex={0}
                role="article"
                aria-labelledby={`step-${index}-title`}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className={`mx-auto w-12 h-12 ${step.bgColor} rounded-lg flex items-center justify-center`}>
                    <IconComponent className={`w-6 h-6 ${step.color}`} aria-label={`Icoon voor ${step.title}`} />
                  </div>

                  <div className="space-y-2">
                    <h3 id={`step-${index}-title`} className="font-semibold text-lg text-balance">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{step.description}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
