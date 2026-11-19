export default function Pisces() {
  const horoscopes = [
    "Pisces: Dreamy deployments – visualize a seamless CI/CD flow.",
    "Pisces: Intuition guides you to a hidden configuration bug.",
    "Pisces: Compassion for users drives better access‑control decisions.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Pisces Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}