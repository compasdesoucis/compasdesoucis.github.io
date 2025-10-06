import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Hammer, Gift, Calendar, Sprout } from "lucide-react"

export function HowToHelp() {
  return (
    <section className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Comment nous aider ?</h2>
            <p className="text-xl text-muted-foreground text-balance leading-relaxed">
              Votre soutien nous permet de continuer nos activités et de servir notre communauté
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="services" className="border-2 rounded-xl px-6 bg-background">
              <AccordionTrigger className="text-xl font-semibold hover:no-underline py-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Hammer className="w-6 h-6 text-primary" />
                  </div>
                  <span>Nos services à la communauté</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed pt-2 pb-6">
                <div className="space-y-4 pl-16">
                  <p className="text-muted-foreground">
                    Dans le cadre de notre engagement scout, nous proposons divers services pour aider notre communauté.
                    Ces petites missions nous permettent également de financer nos activités et nos projets de groupe.
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Travaux de jardinage et entretien d'espaces verts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Aide au déménagement et petits travaux</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Distribution de flyers et aide événementielle</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Nettoyage et rangement</span>
                    </li>
                  </ul>
                  <Button className="mt-4" asChild>
                    <a href="#contact">Faire une demande</a>
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="donations" className="border-2 rounded-xl px-6 bg-background">
              <AccordionTrigger className="text-xl font-semibold hover:no-underline py-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Gift className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <span>Soutenir nos projets</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed pt-2 pb-6">
                <div className="space-y-4 pl-16">
                  <p className="text-muted-foreground">
                    Vos contributions nous aident à financer notre matériel de camping, nos formations, et nos projets
                    communautaires. Chaque don, petit ou grand, fait une réelle différence et nous permet de continuer à
                    grandir et à servir.
                  </p>
                  <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                    <p className="font-medium">Nos projets en cours :</p>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Renouvellement de notre équipement de camping</li>
                      <li>• Organisation d'un camp d'été</li>
                      <li>• Projet de nettoyage environnemental</li>
                    </ul>
                  </div>
                  <Button className="mt-4" asChild>
                    <a href="#contact">Contribuer</a>
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="events" className="border-2 rounded-xl px-6 bg-background">
              <AccordionTrigger className="text-xl font-semibold hover:no-underline py-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <span>Participer à nos événements</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed pt-2 pb-6">
                <div className="space-y-4 pl-16">
                  <p className="text-muted-foreground">
                    Nous organisons régulièrement des événements ouverts à tous : journées de nettoyage, ventes de
                    gâteaux, démonstrations de techniques scoutes, et bien plus encore. Votre présence et votre
                    participation sont toujours les bienvenues !
                  </p>
                  <Button variant="outline" className="mt-4 bg-transparent" asChild>
                    <a href="#contact">Rester informé</a>
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="equipment" className="border-2 rounded-xl px-6 bg-background">
              <AccordionTrigger className="text-xl font-semibold hover:no-underline py-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Sprout className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <span>Dons de matériel</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed pt-2 pb-6">
                <div className="space-y-4 pl-16">
                  <p className="text-muted-foreground">
                    Vous avez du matériel de camping, des outils de jardinage ou d'autres équipements dont vous n'avez
                    plus besoin ? Nous acceptons avec gratitude les dons de matériel en bon état qui peuvent servir à
                    nos activités.
                  </p>
                  <Button variant="outline" className="mt-4 bg-transparent" asChild>
                    <a href="#contact">Proposer du matériel</a>
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  )
}
