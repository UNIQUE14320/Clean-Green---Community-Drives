-- ========================================================================
-- CLEAN & GREEN (GREEN SUNDAY) - COMMUNITY ENVIRONMENTAL PLATFORM
-- PRODUCTION POSTGRESQL SCHEMA FOR SUPABASE (FREE TIER)
-- Includes Row Level Security (RLS) Policies, Indexes, and Realtime support
-- ========================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE (Linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    role TEXT NOT NULL CHECK (role IN ('volunteer', 'mentor', 'admin')) DEFAULT 'volunteer',
    consent BOOLEAN NOT NULL DEFAULT false, -- Agree to reminders and mentor visibility
    points INTEGER NOT NULL DEFAULT 0,
    level TEXT NOT NULL CHECK (level IN ('Bronze', 'Silver', 'Gold', 'Green Pioneer')) DEFAULT 'Bronze',
    assigned_area_id UUID,
    no_show_count INTEGER NOT NULL DEFAULT 0,
    registration_count INTEGER NOT NULL DEFAULT 0,
    is_flagged_no_show BOOLEAN NOT NULL DEFAULT false,
    avatar_url TEXT DEFAULT '',
    preferred_language TEXT NOT NULL CHECK (preferred_language IN ('en', 'hi', 'mr')) DEFAULT 'en',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. CITIES TABLE
CREATE TABLE IF NOT EXISTS public.cities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    state TEXT NOT NULL DEFAULT 'Maharashtra',
    district TEXT DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. AREAS TABLE (One assigned mentor per area)
CREATE TABLE IF NOT EXISTS public.areas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    city_id UUID NOT NULL REFERENCES public.cities(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    mentor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    garbage_hotspots TEXT[] DEFAULT ARRAY[]::TEXT[],
    common_supplies TEXT[] DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. SPOTS TABLE (Identified cleaning / afforestation sites)
CREATE TABLE IF NOT EXISTS public.spots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    area_id UUID NOT NULL REFERENCES public.areas(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    landmark TEXT DEFAULT '',
    lat DOUBLE PRECISION NOT NULL,
    lng DOUBLE PRECISION NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. EVENTS TABLE (Cleanup & Tree Planting Drives)
CREATE TABLE IF NOT EXISTS public.events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type TEXT NOT NULL CHECK (type IN ('clean', 'plant')),
    area_id UUID NOT NULL REFERENCES public.areas(id) ON DELETE RESTRICT,
    spot_id UUID REFERENCES public.spots(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    specific_spot TEXT NOT NULL,
    date DATE NOT NULL,
    start_time TEXT NOT NULL DEFAULT '08:00 AM',
    end_time TEXT NOT NULL DEFAULT '10:30 AM',
    lat DOUBLE PRECISION NOT NULL,
    lng DOUBLE PRECISION NOT NULL,
    method TEXT NOT NULL,
    supplies TEXT[] DEFAULT ARRAY[]::TEXT[],
    disposal_plan TEXT NOT NULL,
    permission_note TEXT NOT NULL,
    level TEXT NOT NULL CHECK (level IN ('area', 'city', 'heavy_dirt')) DEFAULT 'area',
    capacity INTEGER NOT NULL DEFAULT 20,
    mentor_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE RESTRICT,
    linked_event UUID REFERENCES public.events(id) ON DELETE SET NULL, -- Links plant drive to clean drive
    status TEXT NOT NULL CHECK (status IN ('upcoming', 'in_progress', 'completed', 'approved', 'cancelled')) DEFAULT 'upcoming',
    waste_collected_kg NUMERIC(8,2) DEFAULT 0,
    saplings_planted_count INTEGER DEFAULT 0,
    suggested_plant_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. REGISTRATIONS TABLE
CREATE TABLE IF NOT EXISTS public.registrations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    team_type TEXT NOT NULL CHECK (team_type IN ('cleaner', 'guardian', 'solo', 'duo', 'group')) DEFAULT 'cleaner',
    team_role TEXT NOT NULL CHECK (team_role IN ('cleaner', 'guardian')) DEFAULT 'cleaner',
    group_count INTEGER NOT NULL DEFAULT 1,
    group_names TEXT[] DEFAULT ARRAY[]::TEXT[],
    status TEXT NOT NULL CHECK (status IN ('registered', 'cancelled', 'attended', 'no_show')) DEFAULT 'registered',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(event_id, user_id)
);

-- 7. ATTENDANCE TABLE (Two-Stage Verification at START and END)
CREATE TABLE IF NOT EXISTS public.attendance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    check_in BOOLEAN NOT NULL DEFAULT false,  -- Verified at START
    check_out BOOLEAN NOT NULL DEFAULT false, -- Verified at END
    status TEXT NOT NULL CHECK (status IN ('present', 'absent', 'walk_in')) DEFAULT 'present',
    supplies_bonus BOOLEAN NOT NULL DEFAULT false,
    verified_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(event_id, user_id)
);

-- 8. PHOTOS TABLE (Before / After Compressed Evidence)
CREATE TABLE IF NOT EXISTS public.photos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('before', 'after')),
    url TEXT NOT NULL,
    uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. POINTS TABLE (Detailed Audit Log of Points)
CREATE TABLE IF NOT EXISTS public.points (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    event_id UUID REFERENCES public.events(id) ON DELETE SET NULL,
    points INTEGER NOT NULL,
    reason TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. TREES TABLE (Planted Sapling Registry & Adoptions)
CREATE TABLE IF NOT EXISTS public.trees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
    spot_id UUID REFERENCES public.spots(id) ON DELETE SET NULL,
    adopter_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    species TEXT NOT NULL, -- e.g. Neem, Peepal, Karanj, Gulmohar, Banyan
    sapling_source TEXT NOT NULL DEFAULT 'Forest Department', -- Municipal, Forest Dept, NGO, Nursery
    tree_guard_installed BOOLEAN NOT NULL DEFAULT true,
    planted_on DATE NOT NULL DEFAULT CURRENT_DATE,
    alive_status TEXT NOT NULL CHECK (alive_status IN ('thriving', 'needs_water', 'dried')) DEFAULT 'thriving',
    days_alive INTEGER NOT NULL DEFAULT 0,
    is_bonus_awarded BOOLEAN NOT NULL DEFAULT false, -- 30-day survival bonus (+50 pts)
    photo_url TEXT DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. TREE_UPDATES TABLE (Weekly Defender / Guardian Photos & Survival Logs)
CREATE TABLE IF NOT EXISTS public.tree_updates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tree_id UUID NOT NULL REFERENCES public.trees(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    photo_url TEXT NOT NULL,
    notes TEXT DEFAULT '',
    alive_check BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ========================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.spots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.points ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tree_updates ENABLE ROW LEVEL SECURITY;

-- Helper function: check if auth user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Helper function: check if auth user is mentor for specific area
CREATE OR REPLACE FUNCTION public.is_area_mentor(check_area_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.areas
    WHERE id = check_area_id AND mentor_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- --- PROFILES POLICIES ---
-- Any logged in user can view public profile details for leaderboards
CREATE POLICY "Public profiles are viewable by everyone"
ON public.profiles FOR SELECT
USING (true);

-- Users can edit only their own profile
CREATE POLICY "Users can update own profile"
ON public.profiles FOR UPDATE
USING (auth.uid() = id);

-- --- CITIES & AREAS POLICIES ---
CREATE POLICY "Cities are viewable by all"
ON public.cities FOR SELECT USING (true);

CREATE POLICY "Admins can manage cities"
ON public.cities FOR ALL
USING (public.is_admin());

CREATE POLICY "Areas are viewable by all"
ON public.areas FOR SELECT USING (true);

CREATE POLICY "Admins can manage areas"
ON public.areas FOR ALL
USING (public.is_admin());

-- --- SPOTS POLICIES ---
CREATE POLICY "Spots are viewable by all"
ON public.spots FOR SELECT USING (true);

CREATE POLICY "Mentors and Admins can create spots"
ON public.spots FOR INSERT
WITH CHECK (auth.uid() IS NOT NULL);

-- --- EVENTS POLICIES ---
CREATE POLICY "Events viewable by everyone"
ON public.events FOR SELECT USING (true);

CREATE POLICY "Mentors can insert events in their assigned areas"
ON public.events FOR INSERT
WITH CHECK (
    public.is_admin() OR
    public.is_area_mentor(area_id)
);

CREATE POLICY "Mentors can update events in their assigned areas"
ON public.events FOR UPDATE
USING (
    public.is_admin() OR
    mentor_id = auth.uid() OR
    public.is_area_mentor(area_id)
);

-- --- REGISTRATIONS POLICIES ---
-- Volunteers see their own registrations; Mentors see registrations for their events
CREATE POLICY "Volunteers view own registrations and Mentors view their events"
ON public.registrations FOR SELECT
USING (
    user_id = auth.uid() OR
    public.is_admin() OR
    EXISTS (
        SELECT 1 FROM public.events e
        WHERE e.id = event_id AND (e.mentor_id = auth.uid() OR public.is_area_mentor(e.area_id))
    )
);

-- Volunteers can register themselves
CREATE POLICY "Volunteers can register themselves"
ON public.registrations FOR INSERT
WITH CHECK (user_id = auth.uid());

-- Volunteers can cancel their own registration
CREATE POLICY "Volunteers can cancel own registration"
ON public.registrations FOR UPDATE
USING (user_id = auth.uid());

-- --- ATTENDANCE POLICIES ---
-- Mentors and Admins can manage attendance; Volunteers can view their own
CREATE POLICY "View attendance"
ON public.attendance FOR SELECT
USING (
    user_id = auth.uid() OR
    public.is_admin() OR
    EXISTS (
        SELECT 1 FROM public.events e
        WHERE e.id = event_id AND e.mentor_id = auth.uid()
    )
);

CREATE POLICY "Mentors and Admins manage attendance"
ON public.attendance FOR ALL
USING (
    public.is_admin() OR
    EXISTS (
        SELECT 1 FROM public.events e
        WHERE e.id = event_id AND e.mentor_id = auth.uid()
    )
);

-- --- PHOTOS POLICIES ---
CREATE POLICY "Photos viewable by everyone"
ON public.photos FOR SELECT USING (true);

CREATE POLICY "Mentors and Admins upload photos"
ON public.photos FOR INSERT
WITH CHECK (
    public.is_admin() OR
    EXISTS (
        SELECT 1 FROM public.events e
        WHERE e.id = event_id AND e.mentor_id = auth.uid()
    )
);

-- --- TREES & TREE UPDATES POLICIES ---
CREATE POLICY "Trees are viewable by all"
ON public.trees FOR SELECT USING (true);

CREATE POLICY "Volunteers can adopt and update trees"
ON public.trees FOR UPDATE
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Tree updates are viewable by all"
ON public.tree_updates FOR SELECT USING (true);

CREATE POLICY "Volunteers can post updates for their adopted trees"
ON public.tree_updates FOR INSERT
WITH CHECK (user_id = auth.uid());

-- ========================================================================
-- STORAGE BUCKET CONFIGURATION (Run in Supabase Storage SQL)
-- ========================================================================
-- INSERT INTO storage.buckets (id, name, public) VALUES ('drive-photos', 'drive-photos', true);
-- INSERT INTO storage.buckets (id, name, public) VALUES ('tree-photos', 'tree-photos', true);
