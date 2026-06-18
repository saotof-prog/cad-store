import { NextResponse } from 'next/server'

interface NewsletterBody {
  name?: string
  email: string
}

export async function POST(request: Request) {
  try {
    const body: NewsletterBody = await request.json()

    if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return NextResponse.json(
        { error: 'Adresse email invalide' },
        { status: 400 }
      )
    }

    const name = body.name?.trim() || 'Client'

    // Ici, intégrez votre service d'emailing (Mailchimp, ConvertKit, Sendinblue, etc.)
    // Exemple: await mailchimp.lists.addListMember(...)
    console.log(`[Newsletter] Nouvel inscrit: ${name} <${body.email}>`)

    return NextResponse.json({
      success: true,
      message: `Merci ${name} ! Vous êtes inscrit à la newsletter.`,
    })
  } catch {
    return NextResponse.json(
      { error: 'Erreur lors de l\'inscription' },
      { status: 500 }
    )
  }
}
