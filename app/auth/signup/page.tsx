'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function SignUp() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      })
      if (res.ok) setSubmitted(true)
    } catch (error) {
      console.error('Signup error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold gradient-text">ProofPad</Link>
          <h1 className="text-3xl font-bold mt-6">Start Free Today</h1>
          <p className="text-gray-400 mt-2">Join 2,000+ service professionals saving hours weekly.</p>
        </div>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="card space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:border-cyan-400 text-white" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:border-cyan-400 text-white" required />
            </div>
            <button type="submit" disabled={loading} className="w-full button-primary flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? 'Creating Account...' : 'Get Started'} <ArrowRight size={20} />
            </button>
            <p className="text-xs text-gray-400 text-center">Already have an account? <Link href="/auth/login" className="text-cyan-400 hover:text-cyan-300">Sign In</Link></p>
          </form>
        ) : (
          <div className="card text-center">
            <div className="w-12 h-12 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-4"><div className="w-8 h-8 bg-cyan-400 rounded-full"></div></div>
            <h2 className="text-2xl font-bold mb-2">Welcome to ProofPad!</h2>
            <p className="text-gray-400 mb-6">We've sent a confirmation email to <strong>{email}</strong>. Click the link to activate your account.</p>
            <p className="text-sm text-gray-500">Didn't receive it? Check your spam folder.</p>
          </div>
        )}
      </div>
    </div>
  )
}
