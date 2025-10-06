import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Tent, Backpack, MapPin, Users, Award } from "lucide-react"

export default function DonsPage() {
  const impacts = [
    {
      icon: Tent,
      title: "Camps d'été",
      description: "Financer nos camps annuels et les activités en pleine nature",
    },
    {
      icon: Backpack,
      title: "Équipement",
      description: "Acheter du matériel de camping et d'aventure de qualité",
    },
    {
      icon: MapPin,
      title: "Sorties",
      description: "Organiser des randonnées et des activités de découverte",
    },
    {
      icon: Users,
      title: "Formation",
      description: "Former nos scouts aux premiers secours et compétences utiles",
    },
    {
      icon: Award,
      title: "Projets solidaires",
      description: "Soutenir des actions caritatives et projets communautaires",
    },
  ]

  return (
    <main className="min-h-screen">
      <section className="py-20 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Heart className="w-16 h-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Soutenez notre groupe</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Vos dons nous permettent de vivre des aventures inoubliables et de développer les valeurs scoutes. Chaque
              contribution, petite ou grande, fait une différence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {impacts.map((impact, index) => (
              <Card key={index} className="border-2 hover:border-secondary transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-4">
                    <impact.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{impact.title}</CardTitle>
                  <CardDescription>{impact.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="max-w-2xl mx-auto space-y-6">
            <Card className="bg-primary/5 border-primary">
              <CardHeader>
                <CardTitle className="text-2xl">Pourquoi nous soutenir ?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  Les Compadesoucis sont un groupe de 6 jeunes scouts passionnés par l'aventure et le service à la
                  communauté. Nous apprenons l'autonomie, le respect de la nature et l'entraide.
                </p>
                <p>
                  Vos dons nous aident à financer nos activités, notre équipement et nos projets solidaires. Ils nous
                  permettent de vivre pleinement notre engagement scout sans que le coût soit un obstacle.
                </p>
                <p className="font-semibold text-foreground">
                  Ensemble, construisons des souvenirs et des valeurs qui dureront toute une vie !
                </p>
              </CardContent>
            </Card>

            <Card className="bg-secondary/10 border-secondary">
              <CardHeader>
                <CardTitle>Comment faire un don ?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p>Pour faire un don, contactez-nous via notre formulaire. Nous acceptons :</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Dons financiers (espèces, chèque, virement)</li>
                  <li>Matériel de camping en bon état</li>
                  <li>Équipement sportif et de plein air</li>
                  <li>Livres et jeux éducatifs</li>
                </ul>
                <p className="text-muted-foreground italic mt-4">
                  Tous les dons sont utilisés exclusivement pour les activités du groupe scout.
                </p>
              </CardContent>
            </Card>

            <div className="text-center">
              <a href="https://www.lepotcommun.fr/pot/ksrslipf" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                  Faire un don
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
