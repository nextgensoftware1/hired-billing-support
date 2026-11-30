'use client';

import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

export default function CanonicalTags() {
  const pathname = usePathname();

  const canonicalHref = useMemo(() => {
    const baseUrl = 'https://hiredbillingsupport.com';
    const path = pathname || '/';

    return `${baseUrl}${path}`;
  }, [pathname]);

  const shouldRenderCanonical = useMemo(() => {
    if (!pathname) return true;

    // These dynamic routes already provide self-referencing canonical tags via
    // Next.js metadata API and should not render the global tag again.
    const hasPageMetadata = /^\/(solutions|blog)\/[^/]+$/.test(pathname)
      || (pathname.startsWith('/who-we-serve/') && pathname !== '/who-we-serve/mso');
    return !hasPageMetadata;
  }, [pathname]);

  if (!shouldRenderCanonical) {
    return null;
  }

  return <link rel="canonical" href={canonicalHref} />;
}
