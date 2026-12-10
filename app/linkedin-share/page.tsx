export default async function LinkedInShare({
  searchParams,
}: {
  searchParams: Promise<{ text?: string }>;
}) {
  const params = await searchParams;
  const text = params.text || 'Check out my portfolio!';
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
