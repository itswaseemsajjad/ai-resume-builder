'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ResumeForm } from '@/components/resume/ResumeForm'
import { ResumeData } from '@/types/resume'

const defaultResume: ResumeData = {
  title: 'My Resume',
  personalInfo: { name: '', email: '', phone: '', location: '', linkedin: '', github: '', website: '' },
  experience: [],
  education: [],
  skills: [],
  summary: ''
}

export default function NewResumePage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)

  const handleSave = async (data: ResumeData) => {
    setSaving(true)
    const res = await fetch('/api/resumes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (res.ok) {
      const r = await res.json()
      router.push(`/resume/${r.id}/preview`)
    }
    setSaving(false)
  }

  return <ResumeForm initialData={defaultResume} onSave={handleSave} saving={saving} />
}
