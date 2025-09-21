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

    // Determine pet type and guest animal
    const iscat = physicalTraits.fur?.includes('cat') || physicalTraits.fur?.includes('feline')
    const isDog = physicalTraits.fur?.includes('dog') || physicalTraits.fur?.includes('canine')
    const petType = iscat ? 'cat' : isDog ? 'dog' : 'pet'
    const guestAnimal = iscat ? 'friendly dog' : isDog ? 'elegant cat' : 'friendly dog'

    // Create dynamic interview-style video prompt
    const videoPrompt = `A podcast studio scene featuring ${petName || 'the host pet'} and a ${guestAnimal}, both sitting at microphones across a table in an interview setup. The style is inspired by the Joe Rogan Experience—think dark, moody lighting, a neon podcast sign in the background says "${petName ? `${petName}'s Experience` : 'Pet Experience'}", and headphones on both animals.

HOST ANIMAL (${petName || 'Main Pet'}) - MUST BE IDENTICAL TO UPLOADED IMAGE:
- ${petType} with ${physicalTraits.color || 'natural coloring'}
- ${physicalTraits.fur || 'fur texture and pattern'}
- ${physicalTraits.eyes || 'expressive eyes'}
- ${physicalTraits.face || 'facial features'}
- ${physicalTraits.size || 'body size'}
- ${physicalTraits.distinguishingFeatures || 'unique characteristics'}
- Positioned as the confident podcast host on the left side

GUEST ANIMAL:
- A realistic and friendly ${guestAnimal} sitting across the table
- Should complement the host but remain secondary focus
- Natural, engaging expressions

ANIMATION REQUIREMENTS:
- ${petName || 'The host'} is animated to move their mouth and make gestures as they conduct the interview
- The ${guestAnimal} responds with natural reactions, head nods, and engaging expressions
- Both animals have natural podcast movements: blinking, slight head tilts, breathing
- Professional interview atmosphere with both animals engaged in conversation
- Duration: 8-12 seconds of smooth, natural animation

STUDIO SETUP:
- Dark, moody podcast studio lighting
- Microphones positioned for both animals
- Professional podcast table setup
- Neon sign: "${petName ? `${petName}'s Experience` : 'Pet Experience'}"
- Headphones on both animals
- Two-shot composition with occasional implied close-ups through camera movement
- Cinematic quality with professional podcast ambience

CRITICAL REQUIREMENT: The ${petType} host must be visually IDENTICAL to the original uploaded image—same ${physicalTraits.color || 'coloring'}, ${physicalTraits.fur || 'fur pattern'}, ${physicalTraits.face || 'face shape'}, and all ${physicalTraits.distinguishingFeatures || 'distinguishing features'}. Do not alter ${petName || 'the host pet'}'s appearance in any way.

Create an engaging interview-style podcast scene with natural animal interactions and professional broadcast quality.`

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