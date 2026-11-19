export default function Gemini() {
  const horoscopes = [
    "Gemini: Your curiosity will lead you to a new automation tool – explore it!",
    "Gemini: Dual‑mind day: balance logic with creativity.",
    "Gemini: A message arrives from an unexpected source – read it carefully.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Gemini Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}