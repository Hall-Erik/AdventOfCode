/*
Input
--------------
Seed: hqrnpjkg
Password start: 1244
Password length: 16
*/

import { Pass } from './pass';

function main() {
  const pass = new Pass('hqrnpjkg');
  console.log(`Part 1: ${pass.getPassword(1244, 16)}`);
}

main();
