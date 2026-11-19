export default function Notify() {
  // Simple counter stored in localStorage for demonstration; never goes away.
  const count = localStorage.getItem("notifyCount") ? parseInt(localStorage.getItem("notifyCount") as string) : 0;
  const newCount = count + 1;
  localStorage.setItem("notifyCount", newCount.toString());

  return (
    <main>
      <h1>You've got mail! 📬</h1>
      <p>New messages: {newCount}</p>
    </main>
  );
}