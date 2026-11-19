export default function Sun() {
  const horoscopes = [
    "Leo season brings bold moves – deploy that feature you've been hesitating on.",
    "The sun highlights your strongest repos – time to showcase them.",
    "Solar flares may disrupt APIs – keep your monitoring sharp.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Solar Flare Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}