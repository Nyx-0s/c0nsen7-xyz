export default function Base64Dance() {
  const text = "C0NSEN7";
  const encoded = btoa(text);
  const chars = encoded.split("");
  return (
    <main>
      <h1>Base64 Dance</h1>
      <p>{text} → {encoded}</p>
      <div style={{ display: "flex", gap: "4px" }}>
        {chars.map((c, i) => (
          <div key={i} style={{ width: "20px", height: "20px", background: "steelblue", animation: `bounce 0.5s infinite`, display: "inline-block" }}>
            {c}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </main>
  );
}