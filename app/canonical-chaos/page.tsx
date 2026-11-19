export default function CanonicalChaos() {
  const urls = [
    "https://whoops.c0nsen7.xyz",
    "https://typo.c0nsen7.xyz",
    "https://lie.c0nsen7.xyz",
  ];
  const url = urls[Math.floor(Math.random() * urls.length)];
  return (
    <main>
      <h1>Canonical Chaos</h1>
      <p>Current canonical: <code>{url}</code></p>
    </main>
  );
}