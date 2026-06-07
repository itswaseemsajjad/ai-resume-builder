import Link from 'next/link'
import { FileText, Zap, Download, Star, CheckCircle } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-100 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg"><FileText className="w-5 h-5 text-white" /></div>
          <span className="text-xl font-bold text-gray-900">ResumeAI</span>
        </div>
        <div className="flex gap-3">
          <Link href="/auth/login" className="text-gray-600 hover:text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">Login</Link>
          <Link href="/auth/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Get Started Free</Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4" /> Powered by GPT-4o
          </div>
          <h1 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Build Your Perfect Resume<br /><span className="text-blue-600">in Minutes with AI</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Create professional, ATS-optimized resumes with AI-powered content suggestions.
            Export to PDF instantly.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/auth/register" className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
              Start Building Free
            </Link>
            <Link href="/auth/login" className="bg-white text-gray-900 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-50 transition-colors border border-gray-200">
              Sign In
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: <Zap className="w-8 h-8 text-blue-600" />, title: 'AI Content Enhancement', desc: 'GPT-4o rewrites your experience descriptions to be more impactful with action verbs and quantified achievements.' },
            { icon: <CheckCircle className="w-8 h-8 text-green-600" />, title: 'ATS Score Analysis', desc: 'Get instant feedback on how your resume performs against applicant tracking systems with improvement suggestions.' },
            { icon: <Download className="w-8 h-8 text-purple-600" />, title: 'Professional PDF Export', desc: 'Download a beautifully formatted PDF resume ready to send to employers. Multiple templates available.' },
          ].map((f) => (
            <div key={f.title} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-gray-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">{f.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-blue-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to build your dream resume?</h2>
          <p className="text-blue-100 mb-8 text-lg">Join thousands of job seekers who landed their dream jobs with ResumeAI</p>
          <Link href="/auth/register" className="bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-50 transition-colors inline-block">
            Get Started for Free
          </Link>
        </div>
      </main>
    </div>
  )
}
