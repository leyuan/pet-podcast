import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      pet_images: {
        Row: {
          id: string
          user_id: string
          image_url: string
          pet_name: string | null
          pet_type: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          image_url: string
          pet_name?: string | null
          pet_type?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          image_url?: string
          pet_name?: string | null
          pet_type?: string | null
          created_at?: string
        }
      }
      podcast_videos: {
        Row: {
          id: string
          user_id: string
          pet_image_id: string
          video_url: string | null
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          pet_image_id: string
          video_url?: string | null
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          pet_image_id?: string
          video_url?: string | null
          status?: string
          created_at?: string
        }
      }
    }
  }
}