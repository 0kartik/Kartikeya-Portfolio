/*
  # Create contact_messages table

  1. New Tables
    - `contact_messages`
      - `id` (uuid, primary key, auto-generated)
      - `name` (text, not null) — sender's full name
      - `email` (text, not null) — sender's email address
      - `subject` (text, not null) — message subject
      - `message` (text, not null) — message body
      - `created_at` (timestamptz) — submission timestamp

  2. Security
    - Enable RLS on `contact_messages` table
    - Anon users can INSERT (submit a contact form) but cannot SELECT
    - No authenticated user policy — submissions are write-only from the public

  3. Notes
    - This table captures portfolio contact form submissions
    - Data is write-only for public visitors; reading requires direct DB access
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL DEFAULT '',
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can submit contact messages"
  ON contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (
    length(trim(name)) > 0 AND
    length(trim(email)) > 0 AND
    length(trim(message)) > 0
  );
