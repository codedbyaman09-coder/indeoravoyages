'use client';
import { useEffect } from 'react';

export default function PageBehaviour({ bodyClass, bodyId, scripts }) {
  useEffect(() => {
    if (bodyClass) {
      document.body.className = bodyClass;
    }
    if (bodyId) {
      document.body.id = bodyId;
    }
    
    // Cleanup function
    return () => {
      document.body.className = '';
      document.body.id = '';
    };
  }, [bodyClass, bodyId]);

  return (
    <>
      {scripts && scripts.map((script, index) => (
        <script key={index} src={script.src} type={script.type || 'text/javascript'} dangerouslySetInnerHTML={script.code ? { __html: script.code } : undefined} />
      ))}
    </>
  );
}
