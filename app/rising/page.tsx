'use client';

export default function Rising() {
  return (
    <main>
      <h1>Rising Sign Calculator</h1>
      <p>Enter your birth time to discover your rising sign – a quick, fun reading.</p>
      <button onClick={() => alert("Rising sign (example): Gemini rising")}>
        Calculate
      </button>
    </main>
  );
}