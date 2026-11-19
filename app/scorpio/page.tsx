export default function Scorpio() {
  const horoscopes = [
    "Scorpio: Deep‑dive into a vulnerability you’ve been ignoring.",
    "Scorpio: Secrets surface – handle them with care.",
    "Scorpio: Transform a threat into a learning opportunity.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Scorpio Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}