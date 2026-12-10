'use client';

export default function EmojiPictionary() {
  const emojiMap: Record<string, string> = {
    "🍎": "Apple",
    "🐱": "Cat",
    "🚗": "Car",
    "🏠": "House",
    "❤️": "Love",
  };
  const emojis = Object.keys(emojiMap);
  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
  const word = emojiMap[randomEmoji];
  return (
    <main>
      <h1>Emoji Pictionary</h1>
      <p>{randomEmoji} stands for {word}</p>
      <button onClick={() => alert(`The word is ${word}`)}>
        Reveal
      </button>
    </main>
  );
}