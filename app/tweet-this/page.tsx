export default function TweetThis({
  query,
}: { query: URLSearchParams }) {
  const text = query.get("text") || "Check out my portfolio!";
  const encoded = encodeURIComponent(text);
  return (
    <main>
      <h1>Tweet This</h1>
      <p>
        "Your text goes here" – easily shareable.
      </p>
      <a
        href={`https://twitter.com/intent/tweet?text=${encoded}`}
        target="_blank"
        rel="noopener"
      >
        Tweet this quote
      </a>
    </main>
  );
}

/* components */ export { TweetThis };