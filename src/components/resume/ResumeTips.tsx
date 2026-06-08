'use client'
import { useState } from 'react'

const tips = [
  { category: 'Summary', tip: 'Start with a powerful 2-3 sentence professional summary that highlights your unique value proposition.' },
  { category: 'Experience', tip: 'Use the STAR method: Situation, Task, Action, Result. Quantify achievements with numbers wherever possible.' },
  { category: 'Skills', tip: 'List technical skills first, then soft skills. Match keywords from the job description to pass ATS systems.' },
  { category: 'Education', tip: 'Include GPA only if above 3.5. List relevant coursework for entry-level positions.' },
  { category: 'Format', tip: 'Keep your resume to 1 page for under 10 years experience. Use consistent fonts and spacing.' },
  { category: 'ATS', tip: 'Avoid tables, headers/footers, and graphics. Use standard section headings like "Experience" and "Education".' },
]

export function ResumeTips() {
  const [activeIdx, setActiveIdx] = useState(0)
  const tip = tips[activeIdx]

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
      <h3 className="text-sm font-semibold text-blue-800 mb-3">💡 Resume Tips</h3>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {tips.map((t, i) => (
          <button
            key={t.category}
            onClick={() => setActiveIdx(i)}
            className={`text-xs px-2.5 py-1 rounded-full font-medium transition-colors ${
              activeIdx === i ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 border border-blue-300 hover:bg-blue-50'
            }`}
          >
            {t.category}
          </button>
        ))}
      </div>
      <p className="text-sm text-blue-700 leading-relaxed">{tip.tip}</p>
    </div>
  )
}
