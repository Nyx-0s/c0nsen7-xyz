export default function CookieMonster() {
  // Set a cookie on visit and read it back
  const set = "theme=dark; Path=/; Max-Age=86400; SameSite=Lax";
  // We'll just demonstrate via a button that sets a cookie (client‑side) and reads it.
  return (
    <main>
      <h1>Cookie Monster</h1>
      <p>Set cookie: <code>theme=dark</code></p>
      <button onClick={() => { document.cookie = "theme=dark; Max-Age=86400"; }}>Set Theme</button>
      <p id="cookieVal"></p>
      <script>
        document.addEventListener("DOMContentLoaded", () => {
          const match = document.cookie.match(/theme=([^;]+)/);
          document.getElementById("cookieVal").textContent = match ? `Current theme: ${match[1]}` : "No theme cookie set.";
        });
      </script>
    </main>
  );
}