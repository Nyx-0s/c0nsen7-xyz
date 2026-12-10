'use client';

import React from 'react';

export default function UserAgentRoulette() {
  const uas = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Safari/605.1.15",
    "Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/115.0",
  ];
  const [ua, setUa] = React.useState<string>(uas[0]);
  React.useEffect(() => {
    const random = uas[Math.floor(Math.random() * uas.length)];
    setUa(random);
  }, []);
  return (
    <main>
      <h1>User‑Agent Roulette</h1>
      <p>Current UA: {ua}</p>
    </main>
  );
}