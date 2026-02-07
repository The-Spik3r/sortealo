-- Add draw_date column to existing raffles table
ALTER TABLE raffles 
ADD COLUMN IF NOT EXISTS draw_date TIMESTAMPTZ NOT NULL DEFAULT NOW();

-- Update existing rows with a default draw date (7 days from creation)
UPDATE raffles 
SET draw_date = created_at + INTERVAL '7 days'
WHERE draw_date = created_at;
