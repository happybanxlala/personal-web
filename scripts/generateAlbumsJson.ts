// run "npx ts-node scripts/generateAlbumsJson.ts" in terminal
const fs = require("fs");
const path = require("path");

const root_path = "public/assets/albums";
const src_path = "/assets/albums";

const imageExtensions = /\.(jpg|jpeg|png|gif)$/i;
const folderExtensions = /^[^.]+$/;

const generateAlbumsJson = (filenames: string[], curr_path: string, is_deep: boolean) => {
  const jsonAlbums = filenames
    .filter((name) => imageExtensions.test(name))
    .map((name) => `${curr_path.replace(root_path, src_path)}/${name}`);

  if (is_deep || jsonAlbums.length > 0) {
    const outputPath = path.join(process.cwd(), curr_path + "/" + "albums.json");
    fs.writeFileSync(outputPath, JSON.stringify(jsonAlbums, null, 2));
  }
};
const traverseFolder = (curr_path: string, action: Function) => {
  const imagesDir = path.join(process.cwd(), curr_path);
  const filenames = fs.readdirSync(imagesDir);

  // deep folder
  const folders = filenames.filter((name: string) => folderExtensions.test(name));
  folders.forEach((name: string) => traverseFolder(`${curr_path}/${name}`, action));
  
  const is_deep = folders.length === 0;
  action(filenames, curr_path, folders.length === 0);

};

traverseFolder(root_path, generateAlbumsJson);

console.log("Generated albums.json");
