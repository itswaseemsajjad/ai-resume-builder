export interface PersonalInfo {
  name: string
  email: string
  phone: string
  location: string
  linkedin?: string
  github?: string
  website?: string
}

export interface Experience {
  id: string
  company: string
  role: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

export interface Education {
  id: string
  degree: string
  school: string
  year: string
  gpa?: string
}

export interface ResumeData {
  id?: string
  title: string
  personalInfo: PersonalInfo
  experience: Experience[]
  education: Education[]
  skills: string[]
  summary: string
}
