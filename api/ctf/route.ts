import type { NextApiRequest, NextApiResponse } from "next";

const FLAG = "codebuff{flag_example}";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const submitted = (req.body?.flag || "").trim();
  if (submitted === FLAG) {
    res.status(200).json({ success: true, message: "Correct! 🎉" });
  } else {
    res.status(403).json({ success: false, message: "Nope. Try again." });
  }
}