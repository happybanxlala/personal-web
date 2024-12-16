import fs from "fs/promises";
import path from "path";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query;
  const subPath = Array.isArray(slug) ? slug.join("/") : slug || '';

  if (!subPath) {
    return res.status(404).json({ error: 'Not Found' });
  }

  const imagesDir = path.join(process.cwd(), `public/assets/albums/${subPath}`);
  
  console.log("Reading directory:", imagesDir); // 日誌輸出

  try {
    const filenames = await fs.readdir(imagesDir);
    const images = filenames.map((filename) => `/assets/albums/${subPath}/${filename}`);
    res.status(200).json(images);
  } catch (error) {
    console.error("Error reading directory:", error); // 捕獲具體錯誤
    res.status(500).json({ error: 'Failed to read directory' });
  }
}