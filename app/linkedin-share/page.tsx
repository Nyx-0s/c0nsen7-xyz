export default function LinkedInShare({
  query,
}: { query: URLSearchParams }) {
  const text = query.get("text") || "Check out my portfolio!";
  const encoded = encodeURIComponent(text);
  return (
    <main>
      <h1>LinkedIn Share</h1>
      <p>Share this text on LinkedIn:</p>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`}
        target="_blank"
        rel="noopener"
      >
        Share on LinkedIn
      </a>
    </main>
  );
}