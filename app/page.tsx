'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle, Zap, BarChart3, FileText, Clock } from 'lucide-react'

const features = [
  {
    icon: FileText,
    title: 'AI Proposal Generator',
    description: 'Turn project briefs into polished, client-ready proposals in seconds.',
  },
  {
    icon: BarChart3,
    title: 'Automatic ROI Reporting',
    description: 'Generate real-time ROI dashboards and performance metrics for clients.',
  },
  {
    icon: Clock,
    title: 'Time & Documentation',
    description: 'Capture time spent and auto-generate service delivery documentation.',
  },
  {
    icon: CheckCircle,
    title: 'Audit-Ready Compliance',
    description: 'Create traceable, compliant documentation for regulated industries.',
  },
  {
    icon: Zap,
    title: 'Instant Case Studies',
    description: 'Transform completed projects into marketing-ready case studies.',
  },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Consulting Director',
    company: 'Strategic Partners LLC',
    quote: 'ProofPad cut our proposal time from 8 hours to 30 minutes. Our clients love the automated ROI dashboards.',
  },
  {
    name: 'Marcus Johnson',
    role: 'Agency Owner',
    company: 'Digital Growth Co',
    quote: 'Finally, a tool that handles the boring stuff. We\'re now winning more deals by showing ROI upfront.',
  },
  {
    name: 'Lisa Patel',
    role: 'Freelance Consultant',
    company: 'Self-Employed',
    quote: 'As a solo consultant, this is a game changer. Professional documentation without hiring a VA.',
  },
]

const pricingTiers = [
  {
    name: 'Starter',
    price: '$0',
    period: 'Forever Free',
    description: 'Perfect for solo professionals and small teams.',
    features: [
      '2 proposals/month',
      '1 ROI dashboard',
      'Basic documentation',
      'Email support',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$49',
    period: 'per month',
    description: 'For growing consulting firms and agencies.',
    features: [
      'Unlimited proposals',
      'Unlimited ROI dashboards',
      'Advanced documentation',
      'AI-powered case studies',
      'Priority email support',
      'Team collaboration',
    ],
    cta: 'Start 14-Day Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'Let\'s talk',
    description: 'For large organizations with complex needs.',
    features: [
      'Everything in Professional',
      'Custom integrations',
      'Dedicated support',
      'SLA guarantees',
      'Custom workflows',
      'Compliance audits',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full bg-dark/80 backdrop-blur-md border-b border-slate-700 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold gradient-text">ProofPad</div>
          <div className="space-x-6">
            <Link href="#features" className="hover:text-cyan-400 transition">Features</Link>
            <Link href="#pricing" className="hover:text-cyan-400 transition">Pricing</Link>
            <Link href="/auth/login" className="button-primary">Sign In</Link>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
          <span className="gradient-text">AI-Powered ROI Documentation</span> for Service Businesses
        </h1>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Stop spending 10 hours on proposals. Let AI generate them instantly. Track ROI. Delight clients.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/auth/signup" className="button-primary flex items-center gap-2">Start Free <ArrowRight size={20} /></Link>
          <Link href="#demo" className="button-secondary">See Demo</Link>
        </div>
        <p className="text-sm text-gray-500 mt-4">No credit card required. Free forever tier available.</p>
      </section>

      <section className="bg-gradient-to-r from-blue-900/20 to-cyan-900/20 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-cyan-400">73%</div>
            <div className="text-gray-400 mt-2">Time saved on proposals</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400">4.8★</div>
            <div className="text-gray-400 mt-2">User satisfaction</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400">2K+</div>
            <div className="text-gray-400 mt-2">Active users</div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 gradient-text">Powerful Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div key={idx} className="card hover:border-cyan-400 transition">
                <Icon size={32} className="text-cyan-400 mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-slate-800 rounded-lg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 gradient-text">Loved by Service Professionals</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="card">
                <p className="text-gray-300 mb-4 italic">"{testimonial.quote}"</p>
                <div className="border-t border-slate-600 pt-4">
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.role}</div>
                  <div className="text-xs text-cyan-400">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 gradient-text">Simple, Transparent Pricing</h2>
        <p className="text-center text-gray-400 mb-16">Start free. Upgrade when you're ready. Cancel anytime.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, idx) => (
            <div key={idx} className={`card transition transform hover:scale-105 ${tier.highlighted ? 'border-cyan-400 scale-105 md:scale-110' : ''}`}>
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <div className="text-4xl font-bold text-cyan-400 mb-2">{tier.price}</div>
              <div className="text-sm text-gray-400 mb-6">{tier.period}</div>
              <p className="text-sm text-gray-400 mb-6">{tier.description}</p>
              <Link href="/auth/signup" className="button-primary block text-center mb-8">{tier.cta}</Link>
              <div className="space-y-3">
                {tier.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-center gap-2 text-sm">
                    <CheckCircle size={16} className="text-cyan-400" />{feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900/40 to-cyan-900/40 rounded-lg max-w-7xl mx-auto mb-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to automate your ROI documentation?</h2>
          <p className="text-gray-400 mb-8">Join 2,000+ service professionals who are saving hours every week.</p>
          <Link href="/auth/signup" className="button-primary inline-flex items-center gap-2">Get Started Free <ArrowRight size={20} /></Link>
        </div>
      </section>

      <footer className="border-t border-slate-700 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-xl font-bold gradient-text mb-4">ProofPad</div>
              <p className="text-sm text-gray-400">AI-powered ROI documentation for service businesses.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#features" className="hover:text-cyan-400">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-cyan-400">Pricing</Link></li>
                <li><Link href="#" className="hover:text-cyan-400">Documentation</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-cyan-400">About</Link></li>
                <li><Link href="#" className="hover:text-cyan-400">Blog</Link></li>
                <li><Link href="#" className="hover:text-cyan-400">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-cyan-400">Privacy</Link></li>
                <li><Link href="#" className="hover:text-cyan-400">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 ProofPad. Built for service businesses. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
