/*
# Create form submission tables for account applications and contact messages

1. New Tables
- `account_applications`: Stores online account opening form submissions.
  - full_name (text, not null)
  - date_of_birth (date)
  - gender (text)
  - phone_number (text)
  - email (text)
  - national_id (text)
  - address (text)
  - account_type (text)
  - preferred_branch (text)
  - occupation (text)
  - employer (text)
  - monthly_income (numeric, nullable)
  - reference_number (text, unique)
  - status (text, default 'pending')
  - created_at (timestamptz, default now())

- `contact_messages`: Stores contact form submissions.
  - name (text, not null)
  - email (text)
  - phone (text)
  - subject (text, not null)
  - message (text, not null)
  - status (text, default 'new')
  - created_at (timestamptz, default now())

2. Security
- Enable RLS on both tables.
- This is a no-auth demo website (no sign-in screen), so the frontend operates as the anon role.
- Allow anon + authenticated to INSERT (public forms accept submissions from anyone).
- No SELECT/UPDATE/DELETE for anon — only insert is needed for public form submission.
*/

CREATE TABLE IF NOT EXISTS account_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  date_of_birth date,
  gender text,
  phone_number text,
  email text,
  national_id text,
  address text,
  account_type text,
  preferred_branch text,
  occupation text,
  employer text,
  monthly_income numeric,
  reference_number text UNIQUE NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE account_applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_applications" ON account_applications;
CREATE POLICY "anon_insert_applications"
ON account_applications FOR INSERT
TO anon, authenticated WITH CHECK (true);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_messages" ON contact_messages;
CREATE POLICY "anon_insert_messages"
ON contact_messages FOR INSERT
TO anon, authenticated WITH CHECK (true);
