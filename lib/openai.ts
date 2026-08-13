import { OpenAI } from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateProposal(projectBrief: string): Promise<string> {
  const message = await openai.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 1500,
    messages: [
      {
        role: 'user',
        content: `You are a professional business proposal writer. Create polished, client-ready proposals.

Write a professional proposal based on this project brief:
${projectBrief}`,
      },
    ],
  })

  return message.content[0].type === 'text' ? message.content[0].text : ''
}

export async function generateROIReport(
  projectDetails: string,
  timeSpent: number,
  deliverables: string[],
  clientFeedback?: string
): Promise<string> {
  const message = await openai.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 1500,
    messages: [
      {
        role: 'user',
        content: `Create an ROI report for a completed project:

Project: ${projectDetails}
Time Spent: ${timeSpent} hours
Deliverables: ${deliverables.join(', ')}${clientFeedback ? `
Client Feedback: ${clientFeedback}` : ''}`,
      },
    ],
  })

  return message.content[0].type === 'text' ? message.content[0].text : ''
}
