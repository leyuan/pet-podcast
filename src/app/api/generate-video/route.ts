import { NextRequest, NextResponse } from 'next/server'
import Replicate from 'replicate'

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
})

export async function POST(request: NextRequest) {
  try {
    const { coverImageUrl, petName, description } = await request.json()

    if (!coverImageUrl || !description) {
      return NextResponse.json({ error: 'Cover image and pet description are required' }, { status: 400 })
    }

    // Build detailed prompt for video generation using pet info
    const physicalTraits = description.physicalTraits || {}
    const petDescription = description.description || ''

    // Create dynamic video prompt based on pet characteristics
    const videoPrompt = `Create a dynamic podcast-style video featuring ${petName || 'this adorable pet'}.

ANIMATION REQUIREMENTS:
- Start with the podcast cover as base
- ${petName || 'The pet'} should have subtle, natural movements (blinking, slight head tilts, breathing)
- Background should have gentle podcast studio ambiance (subtle lighting changes, maybe some steam from coffee)
- Professional podcast studio atmosphere
- Keep the ${physicalTraits.color || 'beautiful'} colored ${physicalTraits.fur?.includes('cat') ? 'cat' : physicalTraits.fur?.includes('dog') ? 'dog' : 'pet'} as the main focus
- Smooth, subtle animations that maintain the professional podcast aesthetic
- Duration: 5-10 seconds
- High quality, smooth motion

CHARACTER ANIMATION:
- ${petName || 'The pet'} should look confident and charismatic like a podcast host
- Natural ${physicalTraits.eyes || 'eye'} movements and expressions
- Slight head movements as if listening or responding
- Maintain the exact same ${physicalTraits.color || 'coloring'} and ${physicalTraits.distinguishingFeatures || 'features'} from the cover image

STUDIO ELEMENTS:
- Subtle microphone movements
- Gentle studio lighting effects
- Professional podcast ambiance
- Keep all text "${petName ? `${petName}'s Experience` : 'Pet Experience'}" clearly visible

Make the changes happen smoothly and naturally, creating an engaging podcast intro video.`

    console.log('Generating video with Veo-3 using prompt:', videoPrompt)

    const input = {
      image: coverImageUrl,
      prompt: videoPrompt
    }

    const output = await replicate.run("google/veo-3", { input }) as any

    // Get the URL from Veo-3 output
    const videoUrl = output.url()

    return NextResponse.json({
      videoUrl: videoUrl,
      message: 'Video generated successfully'
    })

  } catch (error) {
    console.error('Error generating video:', error)
    return NextResponse.json(
      { error: 'Failed to generate video' },
      { status: 500 }
    )
  }
}