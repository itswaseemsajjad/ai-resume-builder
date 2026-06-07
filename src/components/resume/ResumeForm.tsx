'use client'
import { useState } from 'react'
import { ResumeData, Experience, Education } from '@/types/resume'
import { v4 as uuidv4 } from 'uuid'
import { Plus, Trash2, Sparkles, Save, ChevronRight, ChevronLeft, FileText } from 'lucide-react'

interface Props { initialData: ResumeData; onSave: (data: ResumeData) => void; saving: boolean }

export function ResumeForm({ initialData, onSave, saving }: Props) {
  const [data, setData] = useState<ResumeData>(initialData)
  const [step, setStep] = useState(0)
  const [enhancing, setEnhancing] = useState<string | null>(null)
  const steps = ['Personal Info', 'Experience', 'Education', 'Skills', 'Summary']

  const enhance = async (text: string, type: string, callback: (v: string) => void) => {
    if (!text.trim()) return
    setEnhancing(type)
    try {
      const res = await fetch('/api/ai/enhance', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text, type }) })
      const d = await res.json()
      if (d.enhanced) callback(d.enhanced)
    } finally { setEnhancing(null) }
  }

  const generateSummary = async () => {
    setEnhancing('summary')
    try {
      const res = await fetch('/api/ai/generate-summary', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ personalInfo: data.personalInfo, experience: data.experience, skills: data.skills }) })
      const d = await res.json()
      if (d.summary) setData(p => ({ ...p, summary: d.summary }))
    } finally { setEnhancing(null) }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-1.5 rounded-lg"><FileText className="w-4 h-4 text-white" /></div>
              <input value={data.title} onChange={e => setData(p => ({ ...p, title: e.target.value }))} className="text-lg font-bold border-0 outline-none bg-transparent" />
            </div>
            <button onClick={() => onSave(data)} disabled={saving} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors text-sm font-medium">
              <Save className="w-4 h-4" />{saving ? 'Saving...' : 'Save Resume'}
            </button>
          </div>
          <div className="flex gap-1">
            {steps.map((s, i) => (
              <button key={s} onClick={() => setStep(i)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${step === i ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>{i + 1}. {s}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        {step === 0 && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-6 text-gray-900">Personal Information</h2>
            <div className="grid grid-cols-2 gap-4">
              {(['name', 'email', 'phone', 'location'] as const).map(field => (
                <div key={field} className={field === 'name' ? 'col-span-2' : ''}>
                  <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{field}</label>
                  <input value={data.personalInfo[field] || ''} onChange={e => setData(p => ({ ...p, personalInfo: { ...p.personalInfo, [field]: e.target.value } }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                </div>
              ))}
              {(['linkedin', 'github', 'website'] as const).map(field => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{field} <span className="text-gray-400">(optional)</span></label>
                  <input value={data.personalInfo[field] || ''} onChange={e => setData(p => ({ ...p, personalInfo: { ...p.personalInfo, [field]: e.target.value } }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            {data.experience.map((exp, i) => (
              <div key={exp.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-gray-900">Experience {i + 1}</h3>
                  <button onClick={() => setData(p => ({ ...p, experience: p.experience.filter(e => e.id !== exp.id) }))} className="text-red-400 hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {(['company', 'role', 'startDate', 'endDate'] as const).map(f => (
                    <div key={f}><label className="block text-sm font-medium text-gray-700 mb-1">{f === 'startDate' ? 'Start Date' : f === 'endDate' ? 'End Date' : f.charAt(0).toUpperCase() + f.slice(1)}</label>
                      <input value={exp[f]} placeholder={f.includes('Date') ? 'Jan 2023' : ''} onChange={e => setData(p => ({ ...p, experience: p.experience.map(ex => ex.id === exp.id ? { ...ex, [f]: e.target.value } : ex) }))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" /></div>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea value={exp.description} rows={3} placeholder="Describe your responsibilities and achievements..."
                    onChange={e => setData(p => ({ ...p, experience: p.experience.map(ex => ex.id === exp.id ? { ...ex, description: e.target.value } : ex) }))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                  <button onClick={() => enhance(exp.description, 'experience', (v) => setData(p => ({ ...p, experience: p.experience.map(ex => ex.id === exp.id ? { ...ex, description: v } : ex) })))}
                    disabled={!!enhancing || !exp.description} className="mt-2 flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 disabled:opacity-40">
                    <Sparkles className="w-3.5 h-3.5" />{enhancing === 'experience' ? 'Enhancing...' : 'Enhance with AI'}
                  </button>
                </div>
              </div>
            ))}
            <button onClick={() => setData(p => ({ ...p, experience: [...p.experience, { id: uuidv4(), company: '', role: '', startDate: '', endDate: '', current: false, description: '' }] }))}
              className="w-full border-2 border-dashed border-gray-300 rounded-2xl p-5 text-gray-500 hover:border-blue-400 hover:text-blue-600 flex items-center justify-center gap-2 transition-colors">
              <Plus className="w-4 h-4" /> Add Work Experience
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            {data.education.map((edu, i) => (
              <div key={edu.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-gray-900">Education {i + 1}</h3>
                  <button onClick={() => setData(p => ({ ...p, education: p.education.filter(e => e.id !== edu.id) }))} className="text-red-400 hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {(['degree', 'school', 'year', 'gpa'] as const).map(f => (
                    <div key={f}><label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{f === 'gpa' ? 'GPA (optional)' : f}</label>
                      <input value={edu[f] || ''} onChange={e => setData(p => ({ ...p, education: p.education.map(ed => ed.id === edu.id ? { ...ed, [f]: e.target.value } : ed) }))}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" /></div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={() => setData(p => ({ ...p, education: [...p.education, { id: uuidv4(), degree: '', school: '', year: '', gpa: '' }] }))}
              className="w-full border-2 border-dashed border-gray-300 rounded-2xl p-5 text-gray-500 hover:border-blue-400 hover:text-blue-600 flex items-center justify-center gap-2 transition-colors">
              <Plus className="w-4 h-4" /> Add Education
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-2 text-gray-900">Skills</h2>
            <p className="text-gray-500 text-sm mb-4">Type a skill and press Enter to add it</p>
            <div className="flex flex-wrap gap-2 mb-4 min-h-[40px]">
              {data.skills.map(skill => (
                <span key={skill} className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium">
                  {skill}
                  <button onClick={() => setData(p => ({ ...p, skills: p.skills.filter(s => s !== skill) }))} className="hover:text-red-500 text-blue-400 leading-none">×</button>
                </span>
              ))}
            </div>
            <input placeholder="e.g. React, Python, TypeScript..." onKeyDown={e => { if (e.key === 'Enter') { const v = (e.target as HTMLInputElement).value.trim(); if (v && !data.skills.includes(v)) setData(p => ({ ...p, skills: [...p.skills, v] }));(e.target as HTMLInputElement).value = '' }}}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
          </div>
        )}

        {step === 4 && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <div><h2 className="text-lg font-semibold text-gray-900">Professional Summary</h2>
                <p className="text-gray-500 text-sm">A brief overview of your career and goals</p></div>
              <button onClick={generateSummary} disabled={!!enhancing} className="flex items-center gap-2 text-sm bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 disabled:opacity-50 transition-colors font-medium">
                <Sparkles className="w-4 h-4" />{enhancing ? 'Generating...' : 'Generate with AI'}
              </button>
            </div>
            <textarea value={data.summary} rows={6} onChange={e => setData(p => ({ ...p, summary: e.target.value }))}
              placeholder="Write a professional summary or click 'Generate with AI' to create one automatically..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm leading-relaxed" />
          </div>
        )}

        <div className="flex justify-between mt-6">
          <button onClick={() => setStep(p => Math.max(0, p - 1))} disabled={step === 0} className="flex items-center gap-2 px-5 py-2.5 text-gray-600 hover:text-gray-900 disabled:opacity-30 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <ChevronLeft className="w-4 h-4" />Previous
          </button>
          <button onClick={() => step < steps.length - 1 ? setStep(p => p + 1) : onSave(data)} disabled={saving}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors font-medium">
            {step < steps.length - 1 ? (<>Next<ChevronRight className="w-4 h-4" /></>) : (saving ? 'Saving...' : <><Save className="w-4 h-4" />Save Resume</>)}
          </button>
        </div>
      </div>
    </div>
  )
}
