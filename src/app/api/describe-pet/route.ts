import { NextRequest, NextResponse } from 'next/server'
import Replicate from 'replicate'

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
})

export async function POST(request: NextRequest) {
  try {
    const { imageUrl, petName } = await request.json()

    if (!imageUrl) {
      return NextResponse.json({ error: 'Image URL is required' }, { status: 400 })
    }

    const systemPrompt = `You are a professional pet analyst. Analyze the uploaded pet image and provide a detailed, vivid description that will be used to create a comedy podcast. Focus on physical characteristics that can be used for humorous observations.

Return your response as a JSON object with this structure:
{
  "description": "A detailed description of the pet's appearance, personality traits visible in the photo, and distinctive features",
  "physicalTraits": {
    "color": "primary and secondary colors",
    "size": "estimated size category",
    "fur": "fur/skin texture and pattern",
    "face": "facial expression and features",
    "eyes": "eye color and expression",
    "distinguishingFeatures": "any unique or notable characteristics"
  },
  "comedyNotes": "Humorous observations about the pet's appearance or expression that could be used in jokes"
}`

    const prompt = petName
      ? `Please analyze this photo of ${petName} and provide a detailed description following the JSON format specified.`
      : `Please analyze this pet photo and provide a detailed description following the JSON format specified.`

    const input = {
      prompt,
      system_prompt: systemPrompt,
      image_input: [imageUrl],
      temperature: 0.7,
      max_completion_tokens: 1000
    }

    let description = ''
    for await (const event of replicate.stream("openai/gpt-4o", { input })) {
      description += event
    }

    // Try to parse as JSON, fallback to text if it fails
    let parsedDescription
    try {
      parsedDescription = JSON.parse(description.trim())
    } catch (e) {
      // If JSON parsing fails, create a structured response from the text
      parsedDescription = {
        description: description.trim(),
        physicalTraits: {
          color: "Various colors",
          size: "Medium",
          fur: "Soft fur",
          face: "Expressive",
          eyes: "Bright",
          distinguishingFeatures: "Unique personality"
        },
        comedyNotes: "Ready for comedy stardom!"
      }
    }

    return NextResponse.json(parsedDescription)

  } catch (error) {
    console.error('Error describing pet:', error)
    return NextResponse.json(
      { error: 'Failed to analyze pet image' },
      { status: 500 }
    )
  }
}