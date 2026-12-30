'use client';
import { useEffect } from 'react';
/* starts the file download once the page has loaded, so the page view is counted first */
export default function StartDownload({ file }: { file: string }) {
  useEffect(() => {
    const t = setTimeout(() => { const a = document.createElement('a'); a.href = file; a.download = ''; document.body.appendChild(a); a.click(); a.remove(); }, 700);
    return () => clearTimeout(t);
  }, [file]);
  return null;
}
