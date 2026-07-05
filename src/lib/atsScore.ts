/**
 * ATS (Applicant Tracking System) scoring utilities.
 *
 * Recruiters increasingly rely on automated resume parsers, so a resume that
 * scores well against common ATS heuristics is more likely to reach a human.
 * `calculateATSScore` runs a resume through a set of weighted checks (contact
 * info completeness, a written summary, quantified experience, and a healthy
 * number of listed skills) and returns a normalized 0–100 percentage plus a
 * per-check breakdown so the UI can show the user exactly what to improve.
 */
interface ResumeData {
  summary?: string
  experience?: Array<{ description?: string }>
  skills?: string[]
  personalInfo?: { name?: string; email?: string; phone?: string }
}

export interface ATSScore {
  score: number
  maxScore: number
  percentage: number
  checks: { label: string; passed: boolean; points: number }[]
}

export function calculateATSScore(resume: ResumeData): ATSScore {
  const checks = [
    { label: 'Has professional summary', passed: Boolean(resume.summary && resume.summary.length > 50), points: 15 },
    { label: 'Has contact information', passed: Boolean(resume.personalInfo?.email && resume.personalInfo?.phone), points: 15 },
    { label: 'Has work experience', passed: Boolean(resume.experience && resume.experience.length > 0), points: 20 },
    { label: 'Has skills listed', passed: Boolean(resume.skills && resume.skills.length >= 3), points: 15 },
    { label: 'Summary is 50+ characters', passed: Boolean(resume.summary && resume.summary.length >= 50), points: 10 },
    { label: 'Has 5+ skills', passed: Boolean(resume.skills && resume.skills.length >= 5), points: 10 },
    { label: 'Experience has descriptions', passed: Boolean(resume.experience?.some((e) => e.description && e.description.length > 20)), points: 15 },
  ]

  const score = checks.reduce((sum, c) => sum + (c.passed ? c.points : 0), 0)
  const maxScore = checks.reduce((sum, c) => sum + c.points, 0)

  return {
    score,
    maxScore,
    percentage: Math.round((score / maxScore) * 100),
    checks,
  }
}
