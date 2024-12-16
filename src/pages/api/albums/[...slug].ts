import fs from "fs/promises";
import path from "path";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { slug } = req.query;
  const subPath = Array.isArray(slug) ? slug.join("/") : slug;

  if (!subPath || subPath === "") {
    return res.status(404).json({ error: "Not Found" });
  }

  // res.status(200).json([]);

  /*    
    The Serverless Function is large which exceeds the maximum size limit of 300mb.
    please use other api (CDN)
  */

  const imagesDir = `public/assets/albums/${subPath}`;//path.join(process.cwd(), `public/assets/albums/${subPath}`);

  try {
    const filenames = await fs.readdir(imagesDir);
    const images = filenames.map((filename: string) => `/assets/albums/${subPath}/${filename}`);
    res.status(200).json(images);
  } catch {
    res.status(500).json({ error: "Failed to read directory" });
  }
}
