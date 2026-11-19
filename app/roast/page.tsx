export default function Roast() {
  const roasts = [
    "Your code might be faster if you commented more.",
    "Did you just copy‑paste that?",
    "Your API rate limits are showing.",
  ];
  const random = roasts[Math.floor(Math.random() * roasts.length)];
  return (
    <main>
      <h1>Playful Roast</h1>
      <p>{random}</p>
    </main>
  );
}