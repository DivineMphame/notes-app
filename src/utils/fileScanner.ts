import fs from "fs";
import path from "path";

export function scanDirectory(dir: string): string[] {
  let results: string[] = [];

  const list = fs.readdirSync(dir);

  list.forEach(file => {
    const fullPath = path.join(dir, file);

    if (fs.statSync(fullPath).isDirectory()) {
      results = results.concat(scanDirectory(fullPath));
    } else {
      results.push(fullPath);
    }
  });

  return results;
}
