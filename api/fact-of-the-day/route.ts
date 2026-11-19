import type { NextApiRequest, NextApiResponse } from "next";

const facts = [
  "MFA can block 99% of automated attacks.",
  "Never reuse passwords across critical accounts.",
  "A strong password should be at least 12 characters long.",
];

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const fact = facts[Math.floor(Math.random() * facts.length)];
  res.status(200).json({ fact });
}