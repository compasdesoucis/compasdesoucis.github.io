import { NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, type, message } = body

    // Validation basique
    if (!name || !email || !type || !message) {
      return NextResponse.json({ error: "Tous les champs obligatoires doivent être remplis" }, { status: 400 })
    }

    const emailContent = `
Nouvelle demande de contact - Les Compadesoucis

Nom: ${name}
Email: ${email}
Téléphone: ${phone || "Non renseigné"}
Type de demande: ${type}

Message:
${message}

---
Envoyé depuis le site Les Compadesoucis
    `.trim()

    await resend.emails.send({
      from: "Les Compadesoucis <onboarding@resend.dev>",
      to: "compasdesoucis@outlook.com",
      subject: `Nouvelle demande: ${type}`,
      text: emailContent,
      replyTo: email,
    })

    return NextResponse.json({
      success: true,
      message: "Votre message a été envoyé avec succès !",
    })
  } catch (error) {
    console.error("[v0] Erreur lors de l'envoi de l'email:", error)
    return NextResponse.json({ error: "Une erreur est survenue lors de l'envoi" }, { status: 500 })
  }
}
