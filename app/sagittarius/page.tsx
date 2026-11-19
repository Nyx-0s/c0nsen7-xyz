export default function Sagittarius() {
  const horoscopes = [
    "Sagittarius: Adventure calls – explore a new tech stack.",
    "Sagittarius: A distant server beckons; plan a secure migration.",
    "Sagittarius: Expand your horizons – both literally and digitally.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Sagittarius Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}