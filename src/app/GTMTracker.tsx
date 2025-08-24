'use client';

import { pageview } from '@/util/gtm';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';


export default function GTMTracker() {
  const pathname = usePathname();

  useEffect(() => {
    pageview(pathname);
  }, [pathname]);

  return null;
}
