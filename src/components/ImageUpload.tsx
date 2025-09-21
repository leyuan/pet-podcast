'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, X, Loader2 } from 'lucide-react'

interface ImageUploadProps {
  onUploadSuccess: (imageUrl: string, imageId: string, petName?: string, petType?: string, description?: any) => void
}

export default function ImageUpload({ onUploadSuccess }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [petName, setPetName] = useState('')
  const [petType, setPetType] = useState('')

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => setPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1
  })

  const uploadImage = async () => {
    if (!acceptedFiles[0] || !preview) return

    setUploading(true)
    try {
      const mockId = `local-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`

      // Call the pet description API
      const response = await fetch('/api/describe-pet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageUrl: preview,
          petName: petName || null
        })
      })

      let petDescription = null
      if (response.ok) {
        petDescription = await response.json()
      } else {
        console.warn('Failed to get pet description, proceeding without it')
      }

      // Pass all data to the parent component
      onUploadSuccess(preview, mockId, petName, petType, petDescription)

      // Clear the form
      setPreview(null)
      setPetName('')
      setPetType('')
    } catch (error) {
      console.error('Error processing image:', error)
      alert('Error processing image. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const clearPreview = () => {
    setPreview(null)
    setPetName('')
    setPetType('')
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {!preview ? (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
            ${isDragActive
              ? 'border-blue-400 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
            }`}
        >
          <input {...getInputProps()} />
          <Upload className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-2 text-sm text-gray-600">
            {isDragActive
              ? 'Drop your pet photo here!'
              : 'Drag & drop your pet photo, or click to select'}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            PNG, JPG, WEBP up to 10MB
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative">
            <img
              src={preview}
              alt="Pet preview"
              className="w-full h-64 object-cover rounded-lg"
            />
            <button
              onClick={clearPreview}
              className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              placeholder="Pet's name (optional)"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={petType}
              onChange={(e) => setPetType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select pet type (optional)</option>
              <option value="dog">Dog</option>
              <option value="cat">Cat</option>
              <option value="bird">Bird</option>
              <option value="rabbit">Rabbit</option>
              <option value="hamster">Hamster</option>
              <option value="other">Other</option>
            </select>

            <button
              onClick={uploadImage}
              disabled={uploading}
              className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {uploading ? (
                <>
                  <Loader2 className="animate-spin h-4 w-4 mr-2" />
                  Analyzing pet...
                </>
              ) : (
                'Analyze & Generate Podcast'
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}