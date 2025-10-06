import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-card border-t py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h3 className="text-3xl font-bold">
              Les <span className="text-primary">Compadesoucis</span>
            </h3>
            <p className="text-muted-foreground">Groupe scout dédié à l'aventure et au service communautaire</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Accueil
            </Link>
            <Link href="/services" className="hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="/dons" className="hover:text-primary transition-colors">
              Dons
            </Link>
            <Link href="/contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          <div className="text-center text-sm text-muted-foreground pt-8 border-t">
            <p>© 2025 Les Compadesoucis. Tous droits réservés.</p>
            <p className="mt-2">Saint-Maur-des-Fossés 94100</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
