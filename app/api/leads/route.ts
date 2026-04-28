import { NextRequest, NextResponse } from 'next/server'

const leads: object[] = []

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, company, phone, teamSize, message } = body

    if (!name || !email || !company) {
      return NextResponse.json({ error: 'Name, email, and company are required.' }, { status: 400 })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    const lead = {
      id: Date.now().toString(),
      name,
      email,
      company,
      phone: phone || '',
      teamSize: teamSize || '',
      message: message || '',
      submittedAt: new Date().toISOString(),
    }

    leads.push(lead)
    console.log('New lead captured:', lead)

    return NextResponse.json(
      { success: true, message: 'Lead captured successfully.', id: (lead as { id: string }).id },
      { status: 201 }
    )
  } catch (error) {
    console.error('Lead capture error:', error)
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ leads, total: leads.length })
}
