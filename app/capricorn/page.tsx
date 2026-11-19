export default function Capricorn() {
  const horoscopes = [
    "Capricorn: Climb the career ladder with a solid security foundation.",
    "Capricorn: Build a legacy of resilient systems.",
    "Capricorn: Patience and discipline harden your defenses.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Capricorn Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}