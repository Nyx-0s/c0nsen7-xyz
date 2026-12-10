'use client';

export default function Captcha() {
  return (
    <main>
      <h1>CAPTCHA</h1>
      <p>Prove you're not a robot:</p>
      <label>
        <input type="checkbox" disabled />
        I'm human
      </label>
      <button onClick={() => window.location.href="https://nyx.runs-on.dev"}>
        Continue anyway
      </button>
    </main>
  );
}