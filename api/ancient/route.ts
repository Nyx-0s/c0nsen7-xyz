import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const ascii = `
   _      _          _ _       _
  | |    | |__   ___| | | ___ | | ___   ___  _ __  ___
  | |    | '_ \\ / _ \\ | |/ _ \\ | |/ / | | | | '_ \\/ __|
  | |____| | | |  __/ | | (_) | |   <  |_| | | | | (__
  |_____|_| |_|\\___|_|_|\\___/ |_|\\_\\\\___/|_| |_|\\___|
`.trim();
  res.setHeader("Content-Type", "text/plain");
  res.status(200).send(ascii);
}