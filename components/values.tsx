import { Leaf, Handshake, Lightbulb, Shield } from "lucide-react"

export function Values() {
  const values = [
    {
      icon: Shield,
      title: "Loyauté",
      description: "Fidèles à nos engagements et à nos valeurs scoutes",
    },
    {
      icon: Handshake,
      title: "Solidarité",
      description: "Unis dans l'action et le soutien mutuel",
    },
    {
      icon: Leaf,
      title: "Respect",
      description: "De la nature, des autres et de nous-mêmes",
    },
    {
      icon: Lightbulb,
      title: "Créativité",
      description: "Trouver des solutions innovantes aux défis",
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Nos valeurs</h2>
            <p className="text-xl text-muted-foreground text-balance">
              Les principes qui guident chacune de nos actions
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="flex gap-4 p-6 rounded-xl bg-card border-2 border-transparent hover:border-primary transition-all duration-300"
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-semibold">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
