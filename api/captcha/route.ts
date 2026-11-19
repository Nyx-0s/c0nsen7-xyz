import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  // Always "deny" – the checkbox is disabled, so submission is meaningless.
  res.setHeader("Content-Type", "text/html");
  res.status(200).send(`
    <html><body>
      <h1>Access denied</h1>
      <p>You're human enough – but access is still denied.</p>
      <a href="https://nyx.runs-on.dev">Return home</a>
    </body></html>
  `);
}