/*
  # Create anime table for Crunchyroll data analyst project

  1. New Tables
    - `anime`
      - `id` (uuid, primary key) - Unique identifier for each anime
      - `title` (text) - Anime title
      - `image_url` (text) - URL to anime poster/cover image
      - `rating` (numeric) - Anime rating out of 10
      - `type` (text) - Sub or Dub availability
      - `genre` (text) - Anime genre(s)
      - `description` (text) - Brief description of the anime
      - `created_at` (timestamptz) - Timestamp of record creation

  2. Security
    - Enable RLS on `anime` table
    - Add policy for public read access (data analyst dashboard is public)
    - Add policy for authenticated users to insert/update/delete
*/

CREATE TABLE IF NOT EXISTS anime (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  image_url text NOT NULL,
  rating numeric(3,1) NOT NULL CHECK (rating >= 0 AND rating <= 10),
  type text DEFAULT 'Sub | Dub',
  genre text NOT NULL,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE anime ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view anime data"
  ON anime
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert anime"
  ON anime
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update anime"
  ON anime
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete anime"
  ON anime
  FOR DELETE
  TO authenticated
  USING (true);