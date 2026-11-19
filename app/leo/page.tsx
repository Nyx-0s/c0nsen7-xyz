export default function Leo() {
  const horoscopes = [
    "Leo: Your bold ideas shine – present them with confidence.",
    "Leo: A leadership opportunity appears; step up and secure the network.",
    "Leo: Recognition comes from an unexpected quarter – accept it graciously.",
  ];
  const random = horoscopes[Math.floor(Math.random() * horoscopes.length)];
  return (
    <main>
      <h1>Leo Daily Horoscope</h1>
      <p>{random}</p>
    </main>
  );
}