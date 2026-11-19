export default function Kudos() {
  const count = localStorage.getItem("kudosCount")
    ? parseInt(localStorage.getItem("kudosCount") as string, 10)
    : 0;
  const newCount = count + 1;
  localStorage.setItem("kudosCount", newCount.toString());
  return (
    <main>
      <h1>Give Kudos 👍</h1>
      <p>Total kudos: {newCount}</p>
      <button onClick={() => localStorage.setItem("kudosCount", (newCount).toString())}>
        Kudos!
      </button>
    </main>
  );
}