'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (res.ok) setSubmitted(true)
    } catch (error) {
      console.error('Login error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold gradient-text">ProofPad</Link>
          <h1 className="text-3xl font-bold mt-6">Welcome Back</h1>
          <p className="text-gray-400 mt-2">Sign in to your account to continue.</p>
        </div>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="card space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:outline-none focus:border-cyan-400 text-white" required />
            </div>
            <button type="submit" disabled={loading} className="w-full button-primary flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? 'Signing In...' : 'Sign In'} <ArrowRight size={20} />
            </button>
            <p className="text-xs text-gray-400 text-center">Don't have an account? <Link href="/auth/signup" className="text-cyan-400 hover:text-cyan-300">Sign Up</Link></p>
          </form>
        ) : (
          <div className="card text-center">
            <div className="w-12 h-12 bg-cyan-400/20 rounded-full flex items-center justify-center mx-auto mb-4"><div className="w-8 h-8 bg-cyan-400 rounded-full"></div></div>
            <h2 className="text-2xl font-bold mb-2">Check Your Email</h2>
            <p className="text-gray-400 mb-6">We've sent a magic sign-in link to <strong>{email}</strong>.</p>
            <p className="text-sm text-gray-500">Click the link in the email to sign in instantly.</p>
          </div>
        )}
      </div>
    </div>
  )
}
