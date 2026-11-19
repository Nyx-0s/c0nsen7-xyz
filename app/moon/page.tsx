export default function Moon() {
  const phases = ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"];
  const phase = phases[Math.floor(Math.random() * phases.length)];
  return (
    <main>
      <h1>Lunar Phase</h1>
      <p>Today's phase: {phase}</p>
    </main>
  );
}