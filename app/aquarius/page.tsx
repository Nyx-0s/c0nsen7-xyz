export default function Aquarius() {
  const horoscopes = [
    "Aquarius: Future‑tech ideas flow – experiment with zero‑trust.",
    "Aquarius: Your innovative mindset solves old security puzzles.",
    "Aquarius: Connect with like‑minded innovators at the next meetup.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Aquarius Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}