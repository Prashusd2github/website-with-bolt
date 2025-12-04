/*
  # Create contact submissions table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key, auto-generated)
      - `created_at` (timestamptz, default now())
      - `name` (text, required) - Contact person's name
      - `email` (text, required) - Contact person's email
      - `company` (text, required) - Company name
      - `industry` (text, required) - Industry sector
      - `service` (text, required) - Service interested in
      - `message` (text, required) - Project description
      - `status` (text, default 'new') - Submission status for tracking
  
  2. Security
    - Enable RLS on `contact_submissions` table
    - Add policy for public INSERT access (form submissions)
    - Add policy for authenticated users to read submissions (for admin access)
  
  3. Important Notes
    - Public INSERT policy allows anyone to submit the contact form
    - Only authenticated users can view submissions (protects customer data)
    - Status field allows tracking of submission lifecycle (new, contacted, completed, etc.)
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL,
  industry text NOT NULL,
  service text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new'
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);