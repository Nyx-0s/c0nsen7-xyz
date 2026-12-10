'use client';

export default function ReverseCipher() {
  const input = "C0NSEN7";
  const reversed = input.split("").reverse().join("");
  return (
    <main>
      <h1>Reverse Cipher</h1>
      <p>{input} → {reversed}</p>
      <button onClick={() => navigator.clipboard.writeText(reversed)}>
        Copy
      </button>
    </main>
  );
}