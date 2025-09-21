'use client'

import { useState } from 'react'
import { Loader2, Play, Download } from 'lucide-react'

interface PodcastGeneratorProps {
  imageUrl: string
  imageId: string
  petName?: string
  petType?: string
  description?: any
}


export default function PodcastGenerator({ imageUrl, imageId, petName, petType, description }: PodcastGeneratorProps) {
  const [generatingVideo, setGeneratingVideo] = useState(false)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [coverUrl, setCoverUrl] = useState<string | null>(null)
  const [podcastTitle, setPodcastTitle] = useState<string>('')
  const [generatingCover, setGeneratingCover] = useState(false)


  const generateCover = async () => {
    if (!description) {
      alert('Pet description is required to generate cover')
      return
    }

    setGeneratingCover(true)
    try {
      const response = await fetch('/api/generate-cover', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          petName: petName,
          description: description,
          originalImageUrl: imageUrl
        })
      })

      if (response.ok) {
        const data = await response.json()
        setCoverUrl(data.coverUrl)
        setPodcastTitle(data.title)
      } else {
        throw new Error('Failed to generate cover')
      }
    } catch (error) {
      console.error('Error generating cover:', error)
      alert('Error generating podcast cover. Please try again.')
    } finally {
      setGeneratingCover(false)
    }
  }

  const generateVideo = async () => {
    if (!coverUrl) {
      alert('Please generate a podcast cover first!')
      return
    }

    setGeneratingVideo(true)
    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          coverImageUrl: coverUrl,
          petName: petName,
          description: description
        })
      })

      if (response.ok) {
        const data = await response.json()
        setVideoUrl(data.videoUrl)
      } else {
        throw new Error('Failed to generate video')
      }
    } catch (error) {
      console.error('Error generating video:', error)
      alert('Error generating podcast video. Please try again.')
    } finally {
      setGeneratingVideo(false)
    }
  }

  const generatePodcast = async () => {
    setGenerating(true)
    try {
      generateScript()

      // Simulate processing time for script generation
      await new Promise(resolve => setTimeout(resolve, 2000))

    } catch (error) {
      console.error('Error generating podcast:', error)
      alert('Error generating podcast. Please try again.')
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* AI Analysis Results */}
      {description && (
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-3">🤖 AI Pet Analysis</h3>
          <div className="space-y-3">
            <p className="text-blue-700 text-sm">{description.description}</p>
            {description.physicalTraits && (
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div><strong>Color:</strong> {description.physicalTraits.color}</div>
                <div><strong>Size:</strong> {description.physicalTraits.size}</div>
                <div><strong>Eyes:</strong> {description.physicalTraits.eyes}</div>
                <div><strong>Fur:</strong> {description.physicalTraits.fur}</div>
                {description.physicalTraits.distinguishingFeatures && (
                  <div className="col-span-2"><strong>Special Features:</strong> {description.physicalTraits.distinguishingFeatures}</div>
                )}
              </div>
            )}
            {description.comedyNotes && (
              <div className="bg-white p-3 rounded border border-blue-300">
                <strong className="text-blue-800">Comedy Notes:</strong>
                <p className="text-blue-700 text-sm mt-1">{description.comedyNotes}</p>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md">
        <img
          src={imageUrl}
          alt="Pet"
          className="w-full h-64 object-cover rounded-lg mb-4"
        />

        {!generating && !generatingCover && !generatingVideo && (
          <div className="space-y-3">
            {/* Stage 1: Generate Cover */}
            {!coverUrl && (
              <button
                onClick={generateCover}
                disabled={!description}
                className="w-full bg-purple-500 text-white py-3 px-4 rounded-md hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                Generate Podcast Cover
              </button>
            )}

            {/* Stage 2: Generate Video */}
            {coverUrl && !videoUrl && (
              <button
                onClick={generateVideo}
                className="w-full bg-red-500 text-white py-3 px-4 rounded-md hover:bg-red-600 flex items-center justify-center"
              >
                Generate Podcast Video
              </button>
            )}

            {/* Stage 3: Download Video */}
            {videoUrl && (
              <button
                onClick={() => {
                  const link = document.createElement('a')
                  link.href = videoUrl
                  link.download = `${podcastTitle || 'podcast'}-video.mp4`
                  link.click()
                }}
                className="w-full bg-green-500 text-white py-3 px-4 rounded-md hover:bg-green-600 flex items-center justify-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Podcast Video
              </button>
            )}
          </div>
        )}

        {(generatingCover || generatingVideo) && (
          <div className="text-center py-8">
            <Loader2 className="animate-spin h-8 w-8 mx-auto text-blue-500 mb-4" />
            <p className="text-gray-600">
              {generatingVideo
                ? 'Creating your pet\'s animated podcast video...'
                : 'Creating your personalized podcast cover...'}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              {generatingVideo
                ? 'Using Veo-3 AI to bring your pet to life! This may take 2-3 minutes...'
                : 'Making sure your pet looks identical!'}
            </p>
          </div>
        )}
      </div>

      {/* Podcast Cover Display */}
      {coverUrl && (
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-200">
          <h3 className="font-semibold text-purple-800 mb-4 text-center">🎨 Your Personalized Podcast Cover</h3>
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <img
                src={coverUrl}
                alt={podcastTitle}
                className="w-80 h-45 object-cover rounded-lg shadow-lg border-2 border-purple-300"
                style={{ aspectRatio: '16/9' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
            <div className="text-center">
              <h4 className="text-lg font-bold text-purple-900">{podcastTitle}</h4>
              <p className="text-purple-700 text-sm mt-1">Featuring your identical pet!</p>
            </div>
            <div className="text-center">
              <button
                onClick={() => window.open(coverUrl, '_blank')}
                className="bg-purple-500 text-white px-6 py-2 rounded-md hover:bg-purple-600 flex items-center mx-auto"
              >
                <Download className="h-4 w-4 mr-2" />
                View Full Size
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Podcast Video Display */}
      {videoUrl && (
        <div className="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-lg border border-red-200">
          <h3 className="font-semibold text-red-800 mb-4 text-center">🎬 Your Podcast Video</h3>

          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">Video Generated Successfully! 🎉</h4>
              <p className="text-green-700 text-sm">Your pet's animated interview-style podcast is ready to watch!</p>
            </div>

            {/* Video Player */}
            <div className="bg-black rounded-lg overflow-hidden">
              <video
                controls
                className="w-full h-auto"
                poster={coverUrl || undefined}
                preload="metadata"
              >
                <source src={videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}