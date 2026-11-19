export default function Cancer() {
  const horoscopes = [
    "Cancer: Emotional intuition guides a important security decision.",
    "Cancer: Protect your inner circle – tighten access controls.",
    "Cancer: A nostalgic project resurfaces; give it a modern overhaul.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Cancer Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}