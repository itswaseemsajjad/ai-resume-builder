import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { redirect, notFound } from 'next/navigation'
import { EditResumeClient } from '@/components/resume/EditResumeClient'

export default async function EditResumePage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/auth/login')
  const resume = await prisma.resume.findFirst({ where: { id: params.id, userId: (session.user as any).id } })
  if (!resume) notFound()
  return <EditResumeClient resume={resume} />
}
