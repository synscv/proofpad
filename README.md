# ProofPad

AI-powered ROI documentation platform for service businesses.

## The Problem

Service professionals (consultants, contractors, agencies) waste 10-20% of billable time on:
- Proposal generation (3-6 hours per week)
- Time tracking and documentation
- ROI reporting and client accountability
- Case study creation for marketing

## The Solution

ProofPad automates all of this with AI:

1. **AI Proposal Generator** - Turn project briefs into polished proposals in seconds
2. **Automatic ROI Reporting** - Generate real-time dashboards showing client impact
3. **Time & Documentation** - Capture work and auto-generate delivery documentation
4. **Audit-Ready Compliance** - Create traceable, compliant records
5. **Instant Case Studies** - Transform completed projects into marketing assets

## Market Opportunity

- Service businesses struggle with ROI documentation and manual proposal generation
- ROI tracking tools market growing at 40-80% YoY
- Clients demanding measurable ROI, real-time dashboards, and accountability
- No dominant affordable AI solution targeting service businesses

## Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS, TypeScript
- **Backend**: Next.js API Routes
- **AI**: OpenAI/Claude API
- **Database**: PostgreSQL (future)
- **Hosting**: Vercel (free tier)
- **Auth**: Magic links / Email-based (future)

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
.
├── app/
│   ├── api/              # API routes
│   ├── auth/             # Auth pages
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Styles
├── lib/
│   ├── auth.ts           # Auth utilities
│   ├── db.ts             # Database types
│   └── openai.ts         # AI integration
├── public/               # Static assets
└── package.json
```

## Features

### Phase 1: MVP (Current)
✅ Landing page with pricing
✅ Signup/login pages
✅ API endpoints for proposals & ROI reports
✅ Database schema
✅ Professional UI with gradients

### Phase 2: Dashboard (Next)
- User dashboard
- Proposal generator UI
- ROI report viewer
- Time tracking

### Phase 3: Advanced
- Case study generation
- Client portal
- Integrations (Slack, HubSpot)
- Advanced analytics

## Pricing

- **Starter**: $0/month (2 proposals/month, 1 ROI dashboard)
- **Professional**: $49/month (unlimited, advanced features, team collaboration)
- **Enterprise**: Custom pricing

## Deployment

Deploy to Vercel with zero configuration:

```bash
git push origin main
```

## Environment Variables

Create `.env.local`:

```
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## License

MIT
