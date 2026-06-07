'use client'
import dynamic from 'next/dynamic'
import { ResumeData } from '@/types/resume'
import Link from 'next/link'
import { Download, Pencil, ArrowLeft, FileText } from 'lucide-react'

const PDFViewer = dynamic(() => import('@react-pdf/renderer').then(m => m.PDFViewer), { ssr: false })
const PDFDownloadLink = dynamic(() => import('@react-pdf/renderer').then(m => m.PDFDownloadLink) as any, { ssr: false })

import { ResumePDF } from './ResumePDF'

export function ResumePreviewClient({ resume }: { resume: any }) {
  const data: ResumeData = {
    id: resume.id,
    title: resume.title,
    personalInfo: JSON.parse(resume.personalInfo),
    experience: JSON.parse(resume.experience),
    education: JSON.parse(resume.education),
    skills: JSON.parse(resume.skills),
    summary: resume.summary,
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-400" />
            <h1 className="text-white font-semibold">{resume.title}</h1>
          </div>
        </div>
        <div className="flex gap-3">
          <Link href={`/resume/${resume.id}/edit`} className="flex items-center gap-2 text-sm bg-gray-700 text-white px-3 py-2 rounded-lg hover:bg-gray-600 transition-colors">
            <Pencil className="w-4 h-4" />Edit
          </Link>
          <PDFDownloadLink document={<ResumePDF data={data} />} fileName={`${resume.title.replace(/\s+/g, '_')}.pdf`}>
            {({ loading }: { loading: boolean }) => (
              <button className="flex items-center gap-2 text-sm bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4" />{loading ? 'Preparing...' : 'Download PDF'}
              </button>
            )}
          </PDFDownloadLink>
        </div>
      </div>
      <div className="flex-1">
        <PDFViewer width="100%" height="100%" style={{ minHeight: 'calc(100vh - 64px)' }}>
          <ResumePDF data={data} />
        </PDFViewer>
      </div>
    </div>
  )
}
