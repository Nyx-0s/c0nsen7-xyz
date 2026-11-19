export default function Libra() {
  const horoscopes = [
    "Libra: Balance security and usability – find the equilibrium.",
    "Libra: A partnership offers new insights; collaborate wisely.",
    "Libra: Weigh the options carefully before deploying.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Libra Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}