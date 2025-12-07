import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
})

export async function generateAnalysis(prompt: string, systemPrompt?: string): Promise<string> {
  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      temperature: 0.3,
      system: systemPrompt || 'You are a pediatric health analyst providing insights on infant care data.',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    })

    const content = message.content[0]
    if (content.type === 'text') {
      return content.text
    }

    throw new Error('Unexpected response format from Claude')
  } catch (error) {
    console.error('Claude API error:', error)
    throw new Error('Failed to generate AI analysis')
  }
}

export async function generateStructuredAnalysis<T>(
  prompt: string,
  systemPrompt?: string
): Promise<T> {
  const response = await generateAnalysis(prompt, systemPrompt)

  try {
    // Try to extract JSON from the response
    const jsonMatch = response.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as T
    }

    // If no JSON found, try parsing the entire response
    return JSON.parse(response) as T
  } catch (error) {
    console.error('Failed to parse Claude response as JSON:', response)
    throw new Error('Failed to parse AI analysis response')
  }
}
