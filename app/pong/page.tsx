export default function Pong() {
  return (
    <main>
      <h1>Pong</h1>
      <svg
        width="600"
        height="250"
        style={{ border: "1px solid #ccc" }}
        aria-label="Pong game"
      >
        <rect
          id="paddleLeft"
          width="20"
          height="100"
          fill="#0095dd"
          x="20"
          y="75"
        />
        <rect
          id="paddleRight"
          width="20"
          height="100"
          fill="#ff6b6b"
          x="560"
          y="75"
        />
        <circle id="ball" r="10" fill="#ffdf00" cx="300" cy="125" />
      </svg>

      <p>
        Use <kbd>W</kbd>/<kbd>S</kbd> to move left paddle, arrow keys for right.
      </p>
    </main>
  );
}