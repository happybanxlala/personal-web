// run "npx ts-node scripts/generateAlbumsJson.ts" in terminal
const fs = require("fs");
const path = require("path");

const root_path = "public/assets/albums";
const src_path = "/assets/albums";

const imageExtensions = /\.(jpg|jpeg|png|gif)$/i;
const folderExtensions = /^[^.]+$/;

const generateAlbums = (fileNames: string[], folderPath: string, isLeafFolder: boolean) => {
  const albumImagePaths = fileNames
    .filter((filename) => imageExtensions.test(filename))
    .map((filename) => path.join(folderPath.replace(root_path, src_path), filename));

  if (isLeafFolder || albumImagePaths.length > 0) {
    const outputPath = path.join(process.cwd(), folderPath, "albums.json");
    fs.writeFileSync(outputPath, JSON.stringify(albumImagePaths, null, 2));
  }
};
const traverseFolder = (currentPath: string, executeAction: Function) => {
  const directoryPath = path.join(process.cwd(), currentPath);
  const fileNames = fs.readdirSync(directoryPath);

  const subFolders = fileNames.filter((fileName: string) => folderExtensions.test(fileName));
  subFolders.forEach((subFolderName: string) => traverseFolder(`${currentPath}/${subFolderName}`, executeAction));

  const isLeafFolder = subFolders.length === 0;
  executeAction(fileNames, currentPath, isLeafFolder);
};

traverseFolder(root_path, generateAlbums);

console.log("Generated albums.json");
