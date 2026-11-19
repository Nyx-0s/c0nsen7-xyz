export default function Ctf() {
  return (
    <main>
      <h1>Capture the Flag</h1>
      <p>
        Hidden flag is somewhere in the page source. Submit your guess below.
      </p>
      <form action="/api/ctf" method="post">
        <label>
          Flag:
          <input type="text" name="flag" required />
        </label>
        <button type="submit">Submit</button>
      </form>
    </main>
  );
}