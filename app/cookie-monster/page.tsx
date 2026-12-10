'use client';

import { useEffect, useState } from 'react';

export default function CookieMonster() {
  const [theme, setTheme] = useState<string | null>(null);

  useEffect(() => {
    const match = document.cookie.match(/theme=([^;]+)/);
    setTheme(match ? match[1] : null);
  }, []);

  return (
    <main>
      <h1>Cookie Monster</h1>
      <p>Set cookie: <code>theme=dark</code></p>
      <button
        onClick={() => {
          document.cookie = 'theme=dark; Max-Age=86400; Path=/; SameSite=Lax';
          setTheme('dark');
        }}
      >
        Set Theme
      </button>
      <p id="cookieVal">
        {theme ? `Current theme: ${theme}` : 'No theme cookie set.'}
      </p>
    </main>
  );
}
