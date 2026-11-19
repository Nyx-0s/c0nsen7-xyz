export default function Personality() {
  const roles = ["Red Team", "Blue Team", "DevSecOps", "Security Engineer", "CTF Player"];
  const random = roles[Math.floor(Math.random() * roles.length)];
  return (
    <main>
      <h1>Which Cyber Role Are You?</h1>
      <p>{random}</p>
    </main>
  );
}