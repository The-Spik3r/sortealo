-- Add user_id column to raffles table
ALTER TABLE raffles 
ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id);

-- Enable Row Level Security
ALTER TABLE raffles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own raffles
CREATE POLICY "Users can view own raffles" ON raffles
  FOR SELECT USING (auth.uid() = user_id);

-- Policy: Users can insert their own raffles
CREATE POLICY "Users can create own raffles" ON raffles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own raffles
CREATE POLICY "Users can update own raffles" ON raffles
  FOR UPDATE USING (auth.uid() = user_id);

-- Policy: Public can view any raffle by ID (for shareable result pages)
CREATE POLICY "Public can view raffles by id" ON raffles
  FOR SELECT USING (true);

-- Note: The last policy allows public read access.
-- In the app, we control what data is shown based on status.
-- Finished raffles show winner, others show limited info.
