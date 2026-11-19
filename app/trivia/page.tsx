export default function Trivia() {
  const questions = [
    "What does API stand for? (A) Application Programming Interface",
    "Which language is primarily used for styling web pages? (A) CSS",
    "What does CPU stand for? (A) Central Processing Unit",
  ];
  const random = questions[Math.floor(Math.random() * questions.length)];
  return (
    <main>
      <h1>Daily Trivia</h1>
      <p>{random}</p>
    </main>
  );
}