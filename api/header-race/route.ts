import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  // Collect response headers (simulated; we just return some common ones)
  const headers: Record<string, string> = {};
  // In a real serverless function you'd iterate over req.headers, but here we just return placeholder data.
  res.setHeader("Content-Type", "application/json");
  res.status(200).json(headers);
}