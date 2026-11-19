export default function Taurus() {
  const horoscopes = [
    "Taurus: A favorable day to audit your crypto holdings – HODL or fold?",
    "Taurus: Slow and steady wins the race, especially where security is concerned.",
    "Taurus: Expect a pleasant surprise in your inbox – maybe a job offer!",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Taurus Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}