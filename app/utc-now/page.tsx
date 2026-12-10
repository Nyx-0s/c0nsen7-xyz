'use client';

import React from 'react';

export default function UtcNow() {
  const [utc, setUtc] = React.useState<string>(new Date().toISOString());
  React.useEffect(() => {
    const interval = setInterval(() => setUtc(new Date().toISOString()), 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <main>
      <h1>UTC Now</h1>
      <p>{new Date(utc).toLocaleString()}</p>
    </main>
  );
}