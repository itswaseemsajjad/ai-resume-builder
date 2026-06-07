import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { openai } from '@/lib/openai'

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { text, type } = await req.json()
  const prompts: Record<string, string> = {
    experience: `Rewrite this work experience description to be more impactful. Use strong action verbs, quantify achievements where possible, and keep it concise (2-4 bullet points using • character):\n\n${text}`,
    summary: `Rewrite this professional summary to be compelling and ATS-friendly. Keep it 3-4 sentences:\n\n${text}`,
    skill: `Based on these skills: ${text}\nSuggest 5 additional complementary technical skills. Return only a comma-separated list.`,
  }
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: prompts[type] || prompts.experience }],
    max_tokens: 400,
  })
  return NextResponse.json({ enhanced: completion.choices[0].message.content })
}
