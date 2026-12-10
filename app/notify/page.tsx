'use client';

import { useEffect, useState } from 'react';

export default function Notify() {
  // Simple counter stored in localStorage for demonstration; never goes away.
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem('notifyCount');
    const next = (stored ? parseInt(stored, 10) : 0) + 1;
    window.localStorage.setItem('notifyCount', String(next));
    setCount(next);
  }, []);

  return (
    <main>
      <h1>You've got mail! 📬</h1>
      <p>New messages: {count ?? '…'}</p>
    </main>
  );
}
