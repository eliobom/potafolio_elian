import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://etmhvazrsxlbfzuagwhk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0bWh2YXpyc3hsYmZ6dWFnd2hrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc5NDM4MDAsImV4cCI6MjA3MzUxOTgwMH0.RMOj6OIPAaglqtKBJWUb2SUQB0dCt-WN12vrxITaDfQ';

export const supabase = createClient(supabaseUrl, supabaseKey);

export type Profile = {
  id: string;
  user_id: string;
  name: string | null;
  title: string | null;
  description: string | null;
  profile_image_url: string | null;
  created_at: string;
  updated_at: string;
};

export type Skill = {
  id: string;
  profile_id: string;
  name: string;
  level: 'Básico' | 'Intermedio' | 'Avanzado';
  category: string | null;
  created_at: string;
};

export type Project = {
  id: string;
  profile_id: string;
  title: string;
  description: string | null;
  technologies: string[];
  link: string | null;
  image_url: string | null;
  featured: boolean;
  created_at: string;
  updated_at: string;
};

export type ContactInfo = {
  id: string;
  profile_id: string;
  whatsapp: string | null;
  email: string | null;
  facebook: string | null;
  linkedin: string | null;
  github: string | null;
  created_at: string;
  updated_at: string;
};