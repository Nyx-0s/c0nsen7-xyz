export default function Aries() {
  const horoscopes = [
    "Aries: Today you’ll discover a forgotten vulnerability in an old project – patch it!",
    "Aries: Your ruling planet Mars fuels a surge of creative automation ideas.",
    "Aries: A sudden alert will pop up on your dashboard – don’t ignore it.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Aries Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}