import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  await prisma.resume.updateMany({
    where: { id: params.id, userId: (session.user as any).id },
    data: {
      title: body.title,
      personalInfo: JSON.stringify(body.personalInfo),
      experience: JSON.stringify(body.experience),
      education: JSON.stringify(body.education),
      skills: JSON.stringify(body.skills),
      summary: body.summary || '',
    }
  })
  return NextResponse.json({ success: true })
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await prisma.resume.deleteMany({ where: { id: params.id, userId: (session.user as any).id } })
  return NextResponse.json({ success: true })
}
