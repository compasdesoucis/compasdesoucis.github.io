import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 via-background to-accent/20 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/scout-camping-nature-forest.jpg')] bg-cover bg-center opacity-10" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-bold text-balance">
              Les <span className="text-primary">Compadesoucis</span>
            </h1>
            <div className="flex items-center justify-center gap-4 text-2xl md:text-3xl font-medium">
              <div className="w-12 h-1 bg-primary rounded-full" />
              <span className="text-accent-foreground">Groupe Scout</span>
              <div className="w-12 h-1 bg-accent rounded-full" />
            </div>
          </div>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            Six scouts unis par l'aventure, l'entraide et le service à la communauté
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/services">Découvrir nos services</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent" asChild>
              <Link href="/contact">Nous contacter</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-8 h-8 text-primary" />
      </div>
    </section>
  )
}
