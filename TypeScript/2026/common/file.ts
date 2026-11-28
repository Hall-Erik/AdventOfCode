import fs from 'node:fs/promises';

export async function readLines(filename: string) {
  try {
    const file = await fs.readFile(filename, { encoding: 'utf-8' });
    const lines = file.split('\n');
    lines.pop();
    return lines;
  } catch (e) {
    console.log(`Error reading from input file ${e}`);
    throw e;
  }
}

export async function readFile(filename: string) {
  const file = (await fs.readFile(filename, { encoding: 'utf-8' })).trim();
  return file;
}
