'use client';

import { useEffect } from 'react';
import useSWR from 'swr';
import { getSupabase } from '@/lib/supabase/client';
import { isDemoMode } from '@/lib/mock-data';

type Fetcher<T> = () => Promise<T>;

export function useSupabaseData<T>(
  table: string,
  fetcher: Fetcher<T>,
  enableRealtime: boolean = false
) {
  const demo = isDemoMode();

  // Use SWR for caching, request deduplication, and stale-while-revalidate
  const { data, error, isLoading, mutate } = useSWR<T>(
    table, // Use the table name as the SWR cache key
    fetcher,
    {
      revalidateOnFocus: !demo,
      revalidateIfStale: !demo,
      // We don't poll (refreshInterval) by default because we use realtime for critical data
    }
  );

  useEffect(() => {
    if (demo || !enableRealtime) return;

    let supabase;
    try {
      supabase = getSupabase();
    } catch {
      return;
    }

    const channelName = `realtime-${table}-${Math.random().toString(36).substring(2, 9)}`;
    const channel = supabase
      .channel(channelName)
      .on('postgres_changes', { event: '*', schema: 'public', table }, () => {
        // When database changes, tell SWR to re-fetch and update cache automatically
        mutate();
      });

    const timer = setTimeout(() => {
      channel.subscribe();
    }, 500);

    return () => {
      clearTimeout(timer);
      supabase.removeChannel(channel);
    };
  }, [table, enableRealtime, mutate, demo]);

  return {
    data: data ?? null,
    loading: isLoading,
    error: error ? (error instanceof Error ? error.message : String(error)) : null,
    refetch: mutate
  };
}
