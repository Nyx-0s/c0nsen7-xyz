'use client';

import React from 'react';

export default function MetaCrazy() {
  const titles = [
    "I've just won a free iPhone, send money",
    "Your browser is secretly a toaster",
    "Click here to claim your Nigerian prince inheritance",
    "This page is actually a cat video in disguise",
  ];
  const [title, setTitle] = React.useState<string>(titles[0]);
  React.useEffect(() => {
    const random = titles[Math.floor(Math.random() * titles.length)];
    setTitle(random);
  }, []);
  return (
    <main>
      <h1>{title}</h1>
      <p>Title changes on each refresh.</p>
    </main>
  );
}