export default function Compliment() {
  const compliments = [
    "You're a great coder!",
    "Your UI sense is immaculate.",
    "Keep up the good work!",
  ];
  const random = compliments[Math.floor(Math.random() * compliments.length)];
  return (
    <main>
      <h1>Random Compliment</h1>
      <p>{random}</p>
    </main>
  );
}