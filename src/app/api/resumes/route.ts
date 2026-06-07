import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const resumes = await prisma.resume.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { updatedAt: 'desc' }
  })
  return NextResponse.json(resumes)
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  const resume = await prisma.resume.create({
    data: {
      userId: (session.user as any).id,
      title: body.title,
      personalInfo: JSON.stringify(body.personalInfo),
      experience: JSON.stringify(body.experience),
      education: JSON.stringify(body.education),
      skills: JSON.stringify(body.skills),
      summary: body.summary || '',
    }
  })
  return NextResponse.json(resume)
}
