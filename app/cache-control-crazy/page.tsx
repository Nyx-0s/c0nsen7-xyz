export default function CacheControlCrazy() {
  return (
    <main>
      <h1>Cache‑Control Crazy</h1>
      <p>Response carries <code>Cache-Control: max-age=0, must-revalidate, s-maxage=1</code> forcing revalidation on every visit.</p>
    </main>
  );
}