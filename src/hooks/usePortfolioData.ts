import { useState, useEffect } from 'react';
import { supabase, Profile, Skill, Project, ContactInfo } from '../lib/supabase';

export function usePortfolioData() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch profile
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .single();

      if (profileError) throw profileError;
      setProfile(profileData);

      if (profileData) {
        // Fetch skills
        const { data: skillsData, error: skillsError } = await supabase
          .from('skills')
          .select('*')
          .eq('profile_id', profileData.id)
          .order('created_at', { ascending: true });

        if (skillsError) throw skillsError;
        setSkills(skillsData || []);

        // Fetch projects
        const { data: projectsData, error: projectsError } = await supabase
          .from('projects')
          .select('*')
          .eq('profile_id', profileData.id)
          .order('created_at', { ascending: false });

        if (projectsError) throw projectsError;
        setProjects(projectsData || []);

        // Fetch contact info
        const { data: contactData, error: contactError } = await supabase
          .from('contact_info')
          .select('*')
          .eq('profile_id', profileData.id)
          .single();

        if (contactError && contactError.code !== 'PGRST116') throw contactError;
        setContactInfo(contactData);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    profile,
    skills,
    projects,
    contactInfo,
    loading,
    error,
    refetch: fetchData
  };
}