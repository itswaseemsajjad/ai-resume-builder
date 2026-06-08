export interface ResumeTemplate {
  id: string
  name: string
  description: string
  primaryColor: string
  accentColor: string
}

export const resumeTemplates: ResumeTemplate[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and contemporary design with a bold header',
    primaryColor: '#1e40af',
    accentColor: '#3b82f6',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple and elegant, letting content speak for itself',
    primaryColor: '#111827',
    accentColor: '#6b7280',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Professional and authoritative for senior roles',
    primaryColor: '#1f2937',
    accentColor: '#d97706',
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Stand out with a unique visual structure',
    primaryColor: '#7c3aed',
    accentColor: '#a78bfa',
  },
]

export function getTemplate(id: string): ResumeTemplate {
  return resumeTemplates.find((t) => t.id === id) || resumeTemplates[0]
}
