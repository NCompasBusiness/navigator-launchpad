-- Create reservations table for storing cohort reservation submissions
CREATE TABLE public.reservations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Organization Information
  organization_name TEXT NOT NULL,
  website_url TEXT NOT NULL,
  industry TEXT NOT NULL,
  address TEXT NOT NULL,
  working_environment TEXT NOT NULL,
  staff_size TEXT NOT NULL,
  revenue_size TEXT NOT NULL,
  
  -- Primary Decision-Maker
  decision_maker_name TEXT NOT NULL,
  decision_maker_title TEXT NOT NULL,
  decision_maker_email TEXT NOT NULL,
  decision_maker_phone TEXT NOT NULL,
  
  -- Navigator Readiness
  navigator_readiness TEXT NOT NULL,
  navigator_count TEXT NOT NULL,
  navigator_departments TEXT[] NOT NULL,
  
  -- Current AI Context
  ai_relationship TEXT NOT NULL,
  tools_experimenting TEXT,
  opportunities TEXT,
  barriers TEXT[] NOT NULL,
  goals TEXT NOT NULL,
  
  -- Cohort & Membership Interest
  cohort_preference TEXT NOT NULL,
  tier_preference TEXT NOT NULL,
  
  -- Additional Information
  how_heard TEXT NOT NULL,
  additional_info TEXT,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert into reservations (public form)
CREATE POLICY "Anyone can submit reservations" 
ON public.reservations 
FOR INSERT 
WITH CHECK (true);

-- Only authenticated users (admins) can view submissions
CREATE POLICY "Authenticated users can view reservations" 
ON public.reservations 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

-- Only authenticated users (admins) can update submissions
CREATE POLICY "Authenticated users can update reservations" 
ON public.reservations 
FOR UPDATE 
USING (auth.uid() IS NOT NULL);

-- Create index on email for faster lookups
CREATE INDEX idx_reservations_email ON public.reservations(decision_maker_email);

-- Create index on created_at for sorting
CREATE INDEX idx_reservations_created_at ON public.reservations(created_at DESC);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_reservations_updated_at 
BEFORE UPDATE ON public.reservations 
FOR EACH ROW 
EXECUTE FUNCTION update_updated_at_column();
