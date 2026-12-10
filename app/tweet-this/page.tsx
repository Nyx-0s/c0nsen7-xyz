export default async function TweetThis({
  searchParams,
}: {
  searchParams: Promise<{ text?: string }>;
}) {
  const params = await searchParams;
  const text = params.text || 'Check out my portfolio!';
  const encoded = encodeURIComponent(text);
  return (
    <main>
      <h1>Tweet This</h1>
      <p>
        &quot;Your text goes here&quot; – easily shareable.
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
