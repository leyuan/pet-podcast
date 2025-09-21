# Pet Podcast Studio

A Next.js application that allows users to upload photos of their pets and generate hilarious podcast-style videos with jokes!

## Features

- 🐾 Pet photo upload with drag & drop support
- 🎭 Automated comedy podcast script generation
- 🎬 Mock video generation simulation
- 🔐 Supabase authentication (Google, GitHub, email)
- 📱 Responsive design with Tailwind CSS
- 🗄️ Database storage for pet images and videos

## Tech Stack

- **Frontend**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **File Storage**: Supabase Storage
- **Icons**: Lucide React

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd pet-podcast-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Copy the SQL from `src/lib/database.sql` and run it in the SQL Editor in Supabase

### 4. Configure Environment Variables

Update `.env.local` with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 5. Set Up Authentication

1. In your Supabase dashboard, go to Authentication > Settings
2. Add your site URL (e.g., `http://localhost:3000`) to the redirect URLs
3. Enable the auth providers you want (Google, GitHub, etc.)

### 6. Set Up Storage

1. Go to Storage in your Supabase dashboard
2. The `pet-images` bucket should be created automatically when you run the SQL script
3. Ensure the bucket policies are set correctly for user uploads

### 7. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## How It Works

1. **Authentication**: Users sign in with Google, GitHub, or email
2. **Upload**: Users drag & drop or select pet photos
3. **Storage**: Images are uploaded to Supabase Storage
4. **Database**: Pet metadata is stored in the database
5. **Generation**: Comedy scripts are generated based on pet type
6. **Simulation**: Video generation is simulated (ready for real AI integration)

## Database Schema

### `pet_images`
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key to auth.users)
- `image_url` (Text)
- `pet_name` (Text, Optional)
- `pet_type` (Text, Optional)
- `created_at` (Timestamp)

### `podcast_videos`
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key to auth.users)
- `pet_image_id` (UUID, Foreign Key to pet_images)
- `video_url` (Text, Optional)
- `status` (Text: pending, processing, completed, failed)
- `created_at` (Timestamp)

## Future Enhancements

- Integration with real AI video generation APIs
- Text-to-speech for podcast narration
- More sophisticated joke generation
- Video editing capabilities
- Social sharing features
- Pet recognition AI for automatic pet type detection

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details
