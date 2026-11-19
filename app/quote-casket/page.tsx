export default function QuoteCasket() {
  const quotes = [
    "\"The only way to learn a new programming language is by writing programs.\" – Dennis Ritchie",
    "\"Any sufficiently advanced technology is indistinguishable from magic.\" – Arthur C. Clarke",
    "\"Debugging is programming in itself.\" – Brian Kernighan",
  ];
  const random = quotes[Math.floor(Math.random() * quotes.length)];
  return (
    <main>
      <h1>Quote of the Day</h1>
      <p>{random}</p>
    </main>
  );
}