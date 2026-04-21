import type { NextApiRequest, NextApiResponse } from "next";
import { getRandomTheme, type Theme } from "@/entities/theme";

type ResponseData = { theme: Theme };

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  res.json({ theme: getRandomTheme() });
}
