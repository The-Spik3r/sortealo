-- Create enum type for raffle status
CREATE TYPE raffle_status AS ENUM ('pending', 'paid', 'finished');

-- Create raffles table
CREATE TABLE raffles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  prize TEXT NOT NULL,
  participants TEXT[] NOT NULL DEFAULT '{}',
  status raffle_status NOT NULL DEFAULT 'pending',
  winner TEXT,
  draw_date TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  finished_at TIMESTAMPTZ
);

-- Create index for faster lookups by status
CREATE INDEX idx_raffles_status ON raffles(status);

-- Enable Row Level Security
ALTER TABLE raffles ENABLE ROW LEVEL SECURITY;

-- Policy: Allow service role full access (for server-side operations)
CREATE POLICY "Service role has full access"
  ON raffles
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
