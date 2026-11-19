import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const code = _req.nextUrl.searchParams.get("code");
  if (code) {
    res.status(Number(code)).send(`Status ${code}`);
  } else {
    res.status(200).send("Provide ?code=XX");
  }
}