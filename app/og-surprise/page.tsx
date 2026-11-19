export default function OgSurprise() {
  const images = [
    "/og-meme1.png",
    "/og-meme2.png",
    "/og-meme3.png",
  ];
  const img = images[Math.floor(Math.random() * images.length)];
  return (
    <main>
      <h1>Open Graph Surprise</h1>
      <img src={img} alt="Random OG meme" style={{ maxWidth: "100%", borderRadius: "8px" }} />
    </main>
  );
}