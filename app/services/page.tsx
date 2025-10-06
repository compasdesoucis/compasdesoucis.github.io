import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Hammer, Paintbrush, Package, Users, Sparkles } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: Leaf,
      title: "Jardinage",
      description: "Entretien de jardins, tonte de pelouse, désherbage et plantation",
    },
    {
      icon: Hammer,
      title: "Petits travaux",
      description: "Aide aux déménagements, montage de meubles, rangement",
    },
    {
      icon: Paintbrush,
      title: "Peinture",
      description: "Rafraîchissement de pièces, peinture de clôtures et portails",
    },
    {
      icon: Package,
      title: "Livraisons",
      description: "Courses, livraisons locales et transport de petits objets",
    },
    {
      icon: Users,
      title: "Aide aux personnes",
      description: "Accompagnement, aide aux courses, lecture et compagnie",
    },
    {
      icon: Sparkles,
      title: "Nettoyage",
      description: "Nettoyage de garages, caves, greniers et espaces extérieurs",
    },
  ]

  return (
    <main className="min-h-screen">
      <section className="py-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Nos Services</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Les Compadesoucis proposent une variété de services pour aider la communauté. Chaque mission nous permet
              de financer nos activités scoutes et de développer nos compétences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {services.map((service, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <Card className="max-w-2xl mx-auto bg-secondary/20 border-secondary">
            <CardHeader>
              <CardTitle className="text-2xl">Comment ça marche ?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Contactez-nous</h3>
                  <p className="text-sm text-muted-foreground">Décrivez votre besoin via notre formulaire de contact</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Devis gratuit</h3>
                  <p className="text-sm text-muted-foreground">
                    Nous évaluons le travail et vous proposer un tarif équitable
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Intervention</h3>
                  <p className="text-sm text-muted-foreground">
                    Notre équipe réalise la mission avec sérieux et bonne humeur
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-12">
            <Link href="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Demander un service
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
