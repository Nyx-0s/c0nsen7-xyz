'use client';

import { useEffect, useState } from 'react';

export default function Kudos() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem('kudosCount');
    const next = (stored ? parseInt(stored, 10) : 0) + 1;
    window.localStorage.setItem('kudosCount', String(next));
    setCount(next);
  }, []);

  const bump = () => {
    setCount((current) => {
      const next = (current ?? 0) + 1;
      window.localStorage.setItem('kudosCount', String(next));
      return next;
    });
  };

  return (
    <main>
      <h1>Give Kudos 👍</h1>
      <p>Total kudos: {count ?? '…'}</p>
      <button onClick={bump}>Kudos!</button>
    </main>
  );
}
