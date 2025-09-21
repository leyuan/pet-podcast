-- Create tables for pet podcast app

-- Table for storing pet images
CREATE TABLE pet_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  pet_name TEXT,
  pet_type TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table for storing podcast videos
CREATE TABLE podcast_videos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  pet_image_id UUID REFERENCES pet_images(id) ON DELETE CASCADE,
  video_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE pet_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE podcast_videos ENABLE ROW LEVEL SECURITY;

-- Create policies for pet_images
CREATE POLICY "Users can view their own pet images" ON pet_images
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own pet images" ON pet_images
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own pet images" ON pet_images
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own pet images" ON pet_images
  FOR DELETE USING (auth.uid() = user_id);

-- Create policies for podcast_videos
CREATE POLICY "Users can view their own podcast videos" ON podcast_videos
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own podcast videos" ON podcast_videos
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own podcast videos" ON podcast_videos
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own podcast videos" ON podcast_videos
  FOR DELETE USING (auth.uid() = user_id);

-- Create storage bucket for pet images
INSERT INTO storage.buckets (id, name, public) VALUES ('pet-images', 'pet-images', true);

-- Create policy for storage bucket
CREATE POLICY "Users can upload pet images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'pet-images' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view pet images" ON storage.objects
  FOR SELECT USING (bucket_id = 'pet-images');

CREATE POLICY "Users can update their own pet images in storage" ON storage.objects
  FOR UPDATE USING (bucket_id = 'pet-images' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own pet images in storage" ON storage.objects
  FOR DELETE USING (bucket_id = 'pet-images' AND auth.uid()::text = (storage.foldername(name))[1]);