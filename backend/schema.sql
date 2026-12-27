-- ====================================================================
-- HACKNOVA 2027 SUPABASE DATABASE SCHEMA
-- Execute this SQL in Supabase Dashboard -> SQL Editor
-- ====================================================================

-- 1. Create Registrations Table
CREATE TABLE IF NOT EXISTS public.registrations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    ticket_id VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    college VARCHAR(255) NOT NULL,
    department VARCHAR(100) DEFAULT 'BCA',
    academic_year VARCHAR(50) DEFAULT '1st Year',
    selected_events TEXT[] NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create Events Table
CREATE TABLE IF NOT EXISTS public.events (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    short_desc TEXT NOT NULL,
    team_size VARCHAR(100) NOT NULL,
    prize VARCHAR(100) NOT NULL,
    fee NUMERIC DEFAULT 0,
    fee_label VARCHAR(100) NOT NULL,
    event_date VARCHAR(100) NOT NULL,
    event_time VARCHAR(100) NOT NULL,
    venue VARCHAR(255) NOT NULL,
    featured BOOLEAN DEFAULT false,
    banner TEXT NOT NULL,
    rules TEXT[] DEFAULT '{}'::TEXT[]
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- 4. Only the backend can access registrations.
-- Configure SUPABASE_SECRET_KEY on the backend before applying to an existing project.
begin;
alter table public.registrations enable row level security;
drop policy if exists "Allow Public Registrations Insert" on public.registrations;
drop policy if exists "Allow Public Registrations Select" on public.registrations;
revoke all on public.registrations from public, anon, authenticated;
grant select, insert on public.registrations to service_role;
commit;

-- 5. Create Policies for Events (Public Read)
CREATE POLICY "Allow Public Events Read" 
ON public.events 
FOR SELECT 
USING (true);
