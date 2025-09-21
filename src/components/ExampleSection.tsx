'use client'

import { ArrowRight } from 'lucide-react'

export default function ExampleSection() {

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            See How It Works
          </h2>
          <p className="text-lg text-gray-600">
            Upload a photo of your pet and watch the magic happen!
          </p>
        </div>

        <div className="relative">
          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            {/* Input Example */}
            <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                📸 Your Pet Photo
              </h3>
              <div className="flex-1 flex flex-col">
                <div className="relative flex-1">
                  <img
                    src="/images/example_input.JPEG"
                    alt="Example pet input"
                    className="w-full h-80 object-cover rounded-lg"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk0YTNiOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkV4YW1wbGUgUGV0IFBob3RvPC90ZXh0Pjwvc3ZnPg==';
                    }}
                  />
                </div>
                <p className="text-center text-gray-600 mt-4">
                  Just drag and drop or click to upload any photo of your furry friend!
                </p>
              </div>
            </div>

            {/* Output Example */}
            <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                🎬 Generated Podcast Video
              </h3>
              <div className="flex-1 flex flex-col">
                <div className="relative flex-1">
                  <div className="w-full h-80 rounded-lg overflow-hidden">
                    <iframe
                      src="https://www.loom.com/embed/d1bf682ea5bb4d84bbd02f1960453446?sid=47836619-5ac4-404c-af80-aa294de45176"
                      style={{ border: 0 }}
                      allowFullScreen
                      className="w-full h-full"
                      title="Pet Podcast Example Video"
                    ></iframe>
                  </div>
                </div>
                <p className="text-center text-gray-600 mt-4">
                  AI generates a hilarious podcast-style video featuring your pet with custom jokes!
                </p>
              </div>
            </div>
          </div>

          {/* Arrow positioned in the center between cards */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="bg-blue-500 text-white rounded-full p-3 shadow-lg">
              <ArrowRight className="h-6 w-6" />
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">
              🎭 What You Get:
            </h4>
            <ul className="text-gray-600 space-y-2">
              <li>• Personalized comedy script based on your pet's type</li>
              <li>• Professional podcast-style narration</li>
              <li>• Custom jokes and funny observations</li>
              <li>• Shareable video format</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}