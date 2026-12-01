'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase';

type Visibility = 'loading' | 'visible' | 'hidden' | 'unconfigured' | 'unavailable';

const TimelineContext = createContext<{
  visibility: Visibility;
  refresh: () => Promise<void>;
  save: (visible: boolean) => Promise<boolean>;
} | null>(null);

export function useTimelineVisibility() {
  const context = useContext(TimelineContext);
  if (!context) throw new Error('Timeline visibility requires ClientShell');
  return context;
}

export default function ClientShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [result, setResult] = useState<{ path: string; visibility: Visibility } | null>(null);
  const request = useRef(0);

  const refresh = useCallback(async () => {
    const id = ++request.current;
    const { data, error } = await supabase.from('page_visibility')
      .select('visible').eq('page', 'timeline').single();
    if (id !== request.current) return;
    // Existing installations keep their published timeline until the migration runs.
    let visibility: Visibility = 'unavailable';
    if (error?.code === 'PGRST205' || error?.code === '42P01') visibility = 'unconfigured';
    else if (!error && data) visibility = data.visible ? 'visible' : 'hidden';
    setResult({ path: pathname, visibility });
  }, [pathname]);

  useEffect(() => {
    if (pathname === '/') return;
    const refreshIfVisible = () => {
      if (document.visibilityState === 'visible') void refresh();
    };
    void refresh();
    const timer = window.setInterval(refreshIfVisible, 60_000);
    document.addEventListener('visibilitychange', refreshIfVisible);
    window.addEventListener('online', refreshIfVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshIfVisible);
      window.removeEventListener('online', refreshIfVisible);
    };
  }, [pathname, refresh]);

  const save = async (visible: boolean) => {
    const { data, error } = await supabase.from('page_visibility').update({ visible })
      .eq('page', 'timeline').select('visible').single();
    if (error || data?.visible !== visible) {
      await refresh();
      return false;
    }
    ++request.current;
    setResult({ path: pathname, visibility: visible ? 'visible' : 'hidden' });
    return true;
  };

  const visibility = result?.path === pathname ? result.visibility : 'loading';
  return <TimelineContext.Provider value={{ visibility, refresh, save }}>{children}</TimelineContext.Provider>;
}
