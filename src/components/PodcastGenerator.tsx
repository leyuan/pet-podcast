'use client'

import { useState } from 'react'
import { Loader2, Play, Download } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'

interface PodcastGeneratorProps {
  imageUrl: string
  imageId: string
  petName?: string
  petType?: string
}

const PET_JOKES = {
  dog: [
    "Why don't dogs make good DJs? Because they have such rough beats!",
    "What do you call a dog magician? A labracadabrador!",
    "Why did the dog go to the bank? To make a de-paws-it!"
  ],
  cat: [
    "Why don't cats play poker in the jungle? Too many cheetahs!",
    "What's the difference between a cat and a comma? A cat has claws at the end of paws, and a comma is a pause at the end of a clause!",
    "Why was the cat sitting on the photocopier? Because it wanted to make some paw prints!"
  ],
  default: [
    "Why don't pets ever win at poker? They're always showing their tails!",
    "What do you call a pet that's always cold? A chilli pet!",
    "Why did the pet go to school? To become more pawsome!"
  ]
}

export default function PodcastGenerator({ imageUrl, imageId, petName, petType }: PodcastGeneratorProps) {
  const [generating, setGenerating] = useState(false)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [podcastScript, setPodcastScript] = useState<string>('')
  const { user } = useAuth()

  const generateScript = () => {
    const jokes = PET_JOKES[petType as keyof typeof PET_JOKES] || PET_JOKES.default
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)]

    const script = `
Welcome to Pet Comedy Central!

${petName ? `Today we're featuring the absolutely adorable ${petName}!` : 'Look at this absolutely adorable pet!'}

${petType ? `This beautiful ${petType} has got character written all over their face.` : 'This beautiful pet has got character written all over their face.'}

Now, here's a joke for you: ${randomJoke}

*audience laughter*

But seriously, look at those eyes! They're saying "I may be cute, but I definitely knocked over that plant when you weren't looking."

${petName ? `${petName} looks like the type who` : 'This pet looks like the type who'} would steal your snacks and then give you those innocent puppy dog eyes that make it impossible to stay mad.

Remember folks, pets don't just bring joy to our lives - they bring comedy gold!

That's all for today's Pet Comedy Central. Keep loving those furry, feathered, or scaled family members!
    `.trim()

    setPodcastScript(script)
  }

  const generatePodcast = async () => {
    if (!user) return

    setGenerating(true)
    try {
      generateScript()

      await supabase
        .from('podcast_videos')
        .insert({
          user_id: user.id,
          pet_image_id: imageId,
          status: 'processing'
        })

      await new Promise(resolve => setTimeout(resolve, 3000))

      const mockVideoUrl = `https://example.com/videos/${imageId}.mp4`
      setVideoUrl(mockVideoUrl)

      await supabase
        .from('podcast_videos')
        .update({
          video_url: mockVideoUrl,
          status: 'completed'
        })
        .eq('pet_image_id', imageId)

    } catch (error) {
      console.error('Error generating podcast:', error)
      alert('Error generating podcast. Please try again.')
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <img
          src={imageUrl}
          alt="Pet"
          className="w-full h-64 object-cover rounded-lg mb-4"
        />

        {!generating && !videoUrl && (
          <button
            onClick={generatePodcast}
            className="w-full bg-green-500 text-white py-3 px-4 rounded-md hover:bg-green-600 flex items-center justify-center"
          >
            Generate Comedy Podcast
          </button>
        )}

        {generating && (
          <div className="text-center py-8">
            <Loader2 className="animate-spin h-8 w-8 mx-auto text-blue-500 mb-4" />
            <p className="text-gray-600">Generating your pet's comedy podcast...</p>
            <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
          </div>
        )}

        {videoUrl && (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-800 mb-2">Podcast Generated Successfully! 🎉</h3>
              <p className="text-green-700 text-sm">Your pet's comedy podcast is ready!</p>
            </div>

            <div className="flex space-x-3">
              <button className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 flex items-center justify-center">
                <Play className="h-4 w-4 mr-2" />
                Play Podcast
              </button>
              <button className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 flex items-center justify-center">
                <Download className="h-4 w-4 mr-2" />
                Download
              </button>
            </div>
          </div>
        )}
      </div>

      {podcastScript && (
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-semibold text-gray-800 mb-3">Podcast Script</h3>
          <div className="text-sm text-gray-700 whitespace-pre-line bg-white p-4 rounded border">
            {podcastScript}
          </div>
        </div>
      )}
    </div>
  )
}