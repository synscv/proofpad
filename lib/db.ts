export interface User {
  id: string
  email: string
  name: string
  company?: string
  tier: 'free' | 'professional' | 'enterprise'
  createdAt: Date
  updatedAt: Date
}

export interface Project {
  id: string
  userId: string
  title: string
  description: string
  clientName: string
  budget: number
  status: 'proposal' | 'active' | 'completed'
  startDate: Date
  endDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Proposal {
  id: string
  projectId: string
  userId: string
  content: string
  generatedBy: 'ai' | 'manual'
  sentAt?: Date
  acceptedAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface TimeEntry {
  id: string
  projectId: string
  userId: string
  description: string
  hoursSpent: number
  billableRate: number
  date: Date
  createdAt: Date
}

export interface ROIReport {
  id: string
  projectId: string
  userId: string
  deliverables: string[]
  metricsAchieved: Record<string, number | string>
  totalHours: number
  totalCost: number
  clientValue: number
  roi: number
  generatedAt: Date
  createdAt: Date
}

export interface CaseStudy {
  id: string
  projectId: string
  userId: string
  title: string
  challenge: string
  solution: string
  results: string[]
  metrics: Record<string, string>
  content: string
  publishedAt?: Date
  createdAt: Date
}
