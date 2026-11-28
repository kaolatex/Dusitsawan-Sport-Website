import { useCallback } from 'react';
import { useSupabaseData } from './useSupabaseData';
import { isDemoMode } from '@/lib/mock-data';
import {
  fetchGallery,
  fetchMatches,
  fetchMedals,
  fetchNews,
  fetchSports,
  fetchAthletes,
  fetchStaff,
  fetchCheerMessages,
  fetchSiteSettings,
  fetchPhotoWall,
} from '@/lib/supabase/services';

export function usePhotoWall(status: 'pending' | 'approved' | 'rejected' = 'approved', limit = 50, enableRealtime: boolean = false) {
  const fetcher = useCallback(async () => {
    // For PhotoWall we skip the cache API because it's highly dynamic and user-generated
    return fetchPhotoWall(status, limit);
  }, [status, limit]);
  return useSupabaseData('photo_wall', fetcher, isDemoMode() ? false : enableRealtime);
}

export function useSports(enableRealtime: boolean = false) {
  const fetcher: typeof fetchSports = useCallback(async () => {
    if (isDemoMode() || enableRealtime) return fetchSports();
    try {
      const res = await fetch('/api/cache?type=sports');
      if (!res.ok) throw new Error('Failed to fetch sports');
      return res.json();
    } catch {
      return fetchSports();
    }
  }, [enableRealtime]);
  return useSupabaseData('sports', fetcher, isDemoMode() ? false : enableRealtime);
}

export function useMatches(enableRealtime: boolean = false) {
  const fetcher: typeof fetchMatches = useCallback(async () => {
    if (isDemoMode() || enableRealtime) return fetchMatches();
    try {
      const res = await fetch('/api/cache?type=matches');
      if (!res.ok) throw new Error('Failed to fetch matches');
      return res.json();
    } catch {
      return fetchMatches();
    }
  }, [enableRealtime]);
  return useSupabaseData('matches', fetcher, isDemoMode() ? false : enableRealtime);
}

export function useNews(enableRealtime: boolean = false) {
  const fetcher: typeof fetchNews = useCallback(async () => {
    if (isDemoMode() || enableRealtime) return fetchNews();
    try {
      const res = await fetch('/api/cache?type=news');
      if (!res.ok) throw new Error('Failed to fetch news');
      return res.json();
    } catch {
      return fetchNews();
    }
  }, [enableRealtime]);
  return useSupabaseData('news', fetcher, isDemoMode() ? false : enableRealtime);
}

export function useGallery(enableRealtime: boolean = false) {
  const fetcher: typeof fetchGallery = useCallback(async () => {
    if (isDemoMode() || enableRealtime) return fetchGallery();
    try {
      const res = await fetch('/api/cache?type=gallery');
      if (!res.ok) throw new Error('Failed to fetch gallery');
      return res.json();
    } catch {
      return fetchGallery();
    }
  }, [enableRealtime]);
  return useSupabaseData('gallery', fetcher, isDemoMode() ? false : enableRealtime);
}

export function useMedals(enableRealtime: boolean = false) {
  const fetcher: typeof fetchMedals = useCallback(async () => {
    if (isDemoMode() || enableRealtime) return fetchMedals();
    try {
      const res = await fetch('/api/cache?type=medals');
      if (!res.ok) throw new Error('Failed to fetch medals');
      return res.json();
    } catch {
      return fetchMedals();
    }
  }, [enableRealtime]);
  return useSupabaseData('medals', fetcher, isDemoMode() ? false : enableRealtime);
}

export function useAthletes(enableRealtime: boolean = false) {
  const fetcher: typeof fetchAthletes = useCallback(async () => {
    if (isDemoMode() || enableRealtime) return fetchAthletes();
    try {
      const res = await fetch('/api/cache?type=athletes');
      if (!res.ok) throw new Error('Failed to fetch athletes');
      return res.json();
    } catch {
      return fetchAthletes();
    }
  }, [enableRealtime]);
  return useSupabaseData('athletes', fetcher, isDemoMode() ? false : enableRealtime);
}

export function useStaff(enableRealtime: boolean = false) {
  const fetcher: typeof fetchStaff = useCallback(async () => {
    if (isDemoMode() || enableRealtime) return fetchStaff();
    try {
      const res = await fetch('/api/cache?type=staff');
      if (!res.ok) throw new Error('Failed to fetch staff');
      return res.json();
    } catch {
      return fetchStaff();
    }
  }, [enableRealtime]);
  return useSupabaseData('staff', fetcher, isDemoMode() ? false : enableRealtime);
}

export function useCheerMessages(enableRealtime: boolean = false) {
  const fetcher = useCallback(() => fetchCheerMessages(), []);
  return useSupabaseData('cheer_wall', fetcher, isDemoMode() ? false : enableRealtime);
}

export function useSiteSettings(enableRealtime: boolean = false) {
  const fetcher = useCallback(() => fetchSiteSettings(), []);
  return useSupabaseData('site_settings', fetcher, isDemoMode() ? false : enableRealtime);
}
