export default function TwitterCardShuffle() {
  const cards = ["summary", "summary_large_image", "player", "app"];
  const card = cards[Math.floor(Math.random() * cards.length)];
  return (
    <main>
      <h1>Twitter Card Type</h1>
      <p>Current card type: {card}</p>
    </main>
  );
}