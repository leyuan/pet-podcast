'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import Header from '@/components/Header'
import ImageUpload from '@/components/ImageUpload'
import PodcastGenerator from '@/components/PodcastGenerator'
import ExampleSection from '@/components/ExampleSection'
import { Upload, Wand2, Video } from 'lucide-react'

export default function Home() {
  const { user, loading } = useAuth()
  const [uploadedImage, setUploadedImage] = useState<{
    url: string
    id: string
    name?: string
    type?: string
    description?: any
  } | null>(null)

  const handleUploadSuccess = (imageUrl: string, imageId: string, petName?: string, petType?: string, description?: any) => {
    setUploadedImage({
      url: imageUrl,
      id: imageId,
      name: petName,
      type: petType,
      description: description
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Example Section */}
      <ExampleSection />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-16">
        {!uploadedImage ? (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Create Your Pet's Podcast?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Upload a photo of your furry, feathered, or scaled friend and we'll create a
              personalized comedy podcast just for them!
            </p>
            <div className="max-w-lg mx-auto">
              <ImageUpload onUploadSuccess={handleUploadSuccess} />
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Generate Comedy Podcast
              </h2>
              <p className="text-gray-600 mb-8">
                Your pet's photo is ready! Click below to generate their personalized comedy podcast.
              </p>
            </div>

            <PodcastGenerator
              imageUrl={uploadedImage.url}
              imageId={uploadedImage.id}
              petName={uploadedImage.name}
              petType={uploadedImage.type}
              description={uploadedImage.description}
            />

            <div className="text-center">
              <button
                onClick={() => setUploadedImage(null)}
                className="text-blue-500 hover:text-blue-600 underline"
              >
                Upload a different photo
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Pet Podcast Studio</h3>
          <p className="text-gray-300 mb-6">
            Bringing laughter to pet lovers everywhere, one podcast at a time.
          </p>
          <div className="text-sm text-gray-400">
            <p>&copy; 2024 Pet Podcast Studio. Made with ❤️ for pet lovers.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
