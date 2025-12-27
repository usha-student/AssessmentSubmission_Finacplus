import fs from 'fs';
import path from 'path';

export function writeBookDetails(
  title: string,
  author: string,
  publisher: string
) {
  const filePath = path.join(process.cwd(), 'book-details.txt');

  const content = `
Book Title: ${title}
Author: ${author}
Publisher: ${publisher}
-------------------------
`;

  fs.appendFileSync(filePath, content);
}
