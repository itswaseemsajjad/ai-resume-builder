import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Plus, FileText, Pencil, Eye, Trash2 } from 'lucide-react'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/auth/login')

  const resumes = await prisma.resume.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { updatedAt: 'desc' }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg"><FileText className="w-5 h-5 text-white" /></div>
          <span className="font-bold text-gray-900 text-lg">ResumeAI</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-sm">👋 {session.user?.name}</span>
          <Link href="/api/auth/signout" className="text-sm text-gray-500 hover:text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50">Logout</Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Resumes</h1>
            <p className="text-gray-500 text-sm mt-1">{resumes.length} resume{resumes.length !== 1 ? 's' : ''}</p>
          </div>
          <Link href="/resume/new" className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl hover:bg-blue-700 transition-colors font-medium">
            <Plus className="w-4 h-4" /> New Resume
          </Link>
        </div>

        {resumes.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-gray-100">
            <div className="bg-gray-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <FileText className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No resumes yet</h3>
            <p className="text-gray-500 mb-8">Create your first AI-powered resume in minutes</p>
            <Link href="/resume/new" className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors font-medium">Create Your First Resume</Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map(resume => (
              <div key={resume.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-5">
                  <div className="bg-blue-50 p-3 rounded-xl"><FileText className="w-6 h-6 text-blue-600" /></div>
                  <span className="text-xs text-gray-400">{new Date(resume.updatedAt).toLocaleDateString()}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 text-lg">{resume.title}</h3>
                <p className="text-sm text-gray-400 mb-5">Last updated {new Date(resume.updatedAt).toLocaleDateString()}</p>
                <div className="flex gap-2">
                  <Link href={`/resume/${resume.id}/edit`} className="flex-1 flex items-center justify-center gap-1.5 text-sm bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </Link>
                  <Link href={`/resume/${resume.id}/preview`} className="flex-1 flex items-center justify-center gap-1.5 text-sm bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    <Eye className="w-3.5 h-3.5" /> Preview
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
