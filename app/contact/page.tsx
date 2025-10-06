import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <section className="py-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Contactez-nous</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Une question ? Un service à demander ? Un don à faire ? Remplissez le formulaire ci-dessous et nous vous
              répondrons rapidement.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
      <Footer />
    </main>
  )
}
