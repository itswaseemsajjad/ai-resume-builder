'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ResumeForm } from './ResumeForm'
import { ResumeData } from '@/types/resume'

export function EditResumeClient({ resume }: { resume: any }) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)

  const data: ResumeData = {
    id: resume.id,
    title: resume.title,
    personalInfo: JSON.parse(resume.personalInfo),
    experience: JSON.parse(resume.experience),
    education: JSON.parse(resume.education),
    skills: JSON.parse(resume.skills),
    summary: resume.summary,
  }

  const handleSave = async (d: ResumeData) => {
    setSaving(true)
    await fetch(`/api/resumes/${resume.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(d)
    })
    router.push(`/resume/${resume.id}/preview`)
    setSaving(false)
  }

  return <ResumeForm initialData={data} onSave={handleSave} saving={saving} />
}
