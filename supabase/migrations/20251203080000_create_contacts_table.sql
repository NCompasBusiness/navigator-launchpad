-- Create contacts table for storing contact form submissions
CREATE TABLE public.contacts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  organization TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit contact form (public form)
CREATE POLICY "Anyone can submit contact form"
ON public.contacts
FOR INSERT
WITH CHECK (true);

-- Only authenticated users (admins) can view contact submissions
CREATE POLICY "Authenticated users can view contacts"
ON public.contacts
FOR SELECT
USING (auth.uid() IS NOT NULL);

-- Create index on email for faster lookups
CREATE INDEX idx_contacts_email ON public.contacts(email);

-- Create index on created_at for sorting
CREATE INDEX idx_contacts_created_at ON public.contacts(created_at DESC);
