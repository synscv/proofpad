import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { projectId, deliverables, hoursSpent } = await request.json()
    if (!projectId || !deliverables) {
      return NextResponse.json({ error: 'Project ID and deliverables are required' }, { status: 400 })
    }
    return NextResponse.json({
      message: 'ROI report generated successfully',
      reportId: 'roi_' + Math.random().toString(36).substring(7),
      roi: 250,
      metrics: { deliverables: deliverables.length, hoursSpent, valueDelivered: 'High' },
    }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate ROI report' }, { status: 500 })
  }
}
