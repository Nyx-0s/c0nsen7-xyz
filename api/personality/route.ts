import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const roles = ["Red Team", "Blue Team", "DevSecOps", "Security Engineer", "CTF Player"];
  const random = roles[Math.floor(Math.random() * roles.length)];
  res.status(200).json({ role: random });
}