import { NextRequest, NextResponse } from 'next/server'
import Replicate from 'replicate'

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
})

export async function POST(request: NextRequest) {
  try {
    const { petName, description, originalImageUrl } = await request.json()

    if (!description || !originalImageUrl) {
      return NextResponse.json({ error: 'Pet description and original image are required' }, { status: 400 })
    }

    // Build detailed prompt for IDENTICAL pet reproduction
    const physicalTraits = description.physicalTraits || {}
    const petDescription = description.description || ''

    // Create podcast title
    const podcastTitle = petName ? `${petName}'s Experience` : 'Pet Experience'

    // Build hyper-detailed prompt for exact pet recreation using nano-banana
    const coverPrompt = `Transform this pet image into a professional YouTube video thumbnail/podcast cover in the Joe Rogan Experience style with 16:9 aspect ratio.

EXACT PET SPECIFICATIONS (MUST match the uploaded image exactly):
- Pet type: ${physicalTraits.fur?.includes('cat') || physicalTraits.fur?.includes('feline') ? 'cat' : physicalTraits.fur?.includes('dog') || physicalTraits.fur?.includes('canine') ? 'dog' : 'pet'}
- Color scheme: ${physicalTraits.color || 'natural colors'}
- Fur/coat: ${physicalTraits.fur || 'soft fur'}
- Eye color: ${physicalTraits.eyes || 'expressive eyes'}
- Size: ${physicalTraits.size || 'medium sized'}
- Face shape: ${physicalTraits.face || 'friendly expression'}
- Distinguishing features: ${physicalTraits.distinguishingFeatures || 'unique personality'}

Description: ${petDescription}

STYLE TRANSFORMATION (16:9 YouTube format):
- Dark gradient background (black to dark blue) with podcast studio setting
- Bold, modern typography displaying "${podcastTitle}" prominently
- Professional podcast studio aesthetic with microphones, headphones
- Pet prominently featured on the left side, looking confident
- Podcast studio elements: microphone boom, sound panels, warm lighting
- High contrast, dramatic studio lighting
- YouTube video thumbnail style layout
- Text overlay: "${podcastTitle}" in large, bold white/yellow text
- Professional video cover design, 1920x1080 dimensions

CRITICAL: Keep the EXACT same pet from the original image - same colors, same markings, same expression, same features. Transform background into a professional podcast studio setting suitable for video content.`

    console.log('Generating cover with nano-banana using prompt:', coverPrompt)

    const input = {
      prompt: coverPrompt,
      image_input: [originalImageUrl]
    }

    const output = await replicate.run("google/nano-banana", { input }) as any

    // Get the URL from nano-banana output
    const imageUrl = output.url()

    return NextResponse.json({
      coverUrl: imageUrl,
      title: podcastTitle
    })

  } catch (error) {
    console.error('Error generating podcast cover:', error)
    return NextResponse.json(
      { error: 'Failed to generate podcast cover' },
      { status: 500 }
    )
  }
}