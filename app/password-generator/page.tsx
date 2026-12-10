'use client';

export default function PasswordGenerator() {
  const length = 12;
  const symbols = true;
  const numbers = true;
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  let pwd = "";
  for (let i = 0; i < length; i++) {
    const idx = Math.floor(Math.random() * characters.length);
    pwd += characters[idx];
  }
  return (
    <main>
      <h1>Generated Password</h1>
      <p>{pwd}</p>
      <button onClick={() => navigator.clipboard.writeText(pwd)}>
        Copy
      </button>
    </main>
  );
}