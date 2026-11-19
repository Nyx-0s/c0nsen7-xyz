import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  const questions = [
    "What does API stand for? (A) Application Programming Interface",
    "Which language is primarily used for styling web pages? (A) CSS",
    "What does CPU stand for? (A) Central Processing Unit",
  ];
  const random = questions[Math.floor(Math.random() * questions.length)];
  res.status(200).json({ question: random, answer: null });
}