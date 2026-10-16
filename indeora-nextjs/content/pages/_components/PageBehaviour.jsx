'use client';
import { useEffect } from 'react';
import Script from 'next/script';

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
      {scripts && scripts.map((script, index) => {
        if (script.code) {
          return <script key={index} type={script.type || 'text/javascript'} dangerouslySetInnerHTML={{ __html: script.code }} />;
        }
        return <Script key={index} src={script.src} strategy="lazyOnload" />;
      })}
    </>
  );
}
