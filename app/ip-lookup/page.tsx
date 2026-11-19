export default function IpLookup() {
  // In a real deployment, you'd fetch the client IP from the request headers.
  // For this static example, we just show a placeholder.
  return (
    <main>
      <h1>Your IP</h1>
      <p>Your public IP address would appear here.</p>
      <p>
        <a href="https://www.google.com/search?q=ip+address" target="_blank">
          Look up your IP online
        </a>
      </p>
    </main>
  );
}