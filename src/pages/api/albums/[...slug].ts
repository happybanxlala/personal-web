import fs from "fs";
import path from "path";
import { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const getSlugPath = (): string | undefined => {
    const { slug } = req.query;
    if (Array.isArray(slug)) return slug.join("/");
    if (typeof slug === 'string') return slug;
    return undefined;
  };
  
  // fetch(`/api/albums/circle-trek/taiwan/${slug}`)
  const subPath = getSlugPath();
  
  if (!subPath) {
    return res.status(404).json({ error: 'Not Founddd' });
  }

  const imagesDir = path.join(process.cwd(), `public/assets/albums/${subPath}`);
  try {
    const filenames = fs.readdirSync(imagesDir);
    const images = filenames.map((filename) => `/assets/albums/${subPath}/${filename}`);
    res.status(200).json(images);

  } catch (error) {
    res.status(500).json({ error: 'Failed to read directory' });
  }
}
