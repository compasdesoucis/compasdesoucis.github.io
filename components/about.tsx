import { Card } from "@/components/ui/card"
import { Users, Heart, Compass } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Qui sommes-nous ?</h2>
            <p className="text-xl text-muted-foreground text-balance leading-relaxed">
              Un groupe de six scouts passionnés, dévoués à faire une différence dans notre communauté
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-center">
            <p className="text-lg leading-relaxed text-foreground">
              Les Compadesoucis, c'est avant tout une histoire d'amitié et d'engagement. Nous sommes six jeunes scouts
              qui partagent les mêmes valeurs : l'entraide, le respect de la nature, et le service à la communauté.
              Ensemble, nous relevons des défis, vivons des aventures inoubliables, et cherchons constamment à nous
              améliorer tout en aidant ceux qui nous entourent.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 pt-8">
            <Card className="p-6 text-center space-y-4 border-2 hover:border-primary transition-colors">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">6 Scouts</h3>
              <p className="text-muted-foreground">Une équipe soudée prête à relever tous les défis</p>
            </Card>

            <Card className="p-6 text-center space-y-4 border-2 hover:border-accent transition-colors">
              <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Entraide</h3>
              <p className="text-muted-foreground">Toujours prêts à aider notre communauté</p>
            </Card>

            <Card className="p-6 text-center space-y-4 border-2 hover:border-primary transition-colors">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <Compass className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Aventure</h3>
              <p className="text-muted-foreground">Chaque jour est une nouvelle exploration</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
