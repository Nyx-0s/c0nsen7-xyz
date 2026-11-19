export default function Virgo() {
  const horoscopes = [
    "Virgo: Perfect pseudocode day – write it down before you build.",
    "Virgo: Attention to detail prevents a potential breach.",
    "Virgo: Organize your secrets manager – the stars align.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Virgo Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}