import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { projectBrief } = await request.json()
    if (!projectBrief) {
      return NextResponse.json({ error: 'Project brief is required' }, { status: 400 })
    }
    return NextResponse.json({
      message: 'Proposal generated successfully',
      proposalId: 'prop_' + Math.random().toString(36).substring(7),
      preview: 'Proposal content preview...',
    }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate proposal' }, { status: 500 })
  }
}
