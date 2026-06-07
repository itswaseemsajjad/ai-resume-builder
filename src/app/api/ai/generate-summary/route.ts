import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { openai } from '@/lib/openai'

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { personalInfo, experience, skills } = await req.json()
  const prompt = `Write a compelling 3-4 sentence professional resume summary for ${personalInfo.name || 'a professional'}.
Experience: ${JSON.stringify(experience.slice(0, 3))}
Skills: ${Array.isArray(skills) ? skills.join(', ') : skills}
Make it ATS-friendly, specific, and highlight key value proposition.`
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 250,
  })
  return NextResponse.json({ summary: completion.choices[0].message.content })
}
