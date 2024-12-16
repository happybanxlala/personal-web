import fs from "fs/promises"; // 使用 promises 版本
import path from "path";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query;
  const subPath = Array.isArray(slug) ? slug.join("/") : slug;

  if (!subPath) {
    return res.status(404).json({ error: 'Not Found' });
  }

  const imagesDir = path.join(process.cwd(), `public/assets/albums/${subPath}`);
  
  try {
    const filenames = await fs.readdir(imagesDir); // 使用異步讀取
    const images = filenames.map((filename: string) => `/assets/albums/${subPath}/${filename}`);
    
    // The Serverless Function is large which exceeds the maximum size limit of 300mb.
    // please use other api (CDN)
    
    res.status(200).json([]);
    // res.status(200).json(images);
  } catch {
    res.status(500).json({ error: 'Failed to read directory' });
  }
}