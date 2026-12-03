function findSquares(topLeftX: number, line: number, map: string[][]): number {
  let squaresFound = 0;
  for (let x = topLeftX + 1; x < map[0].length; x++) {
    if (map[line][x] === "#") {
      const distance = x - topLeftX;
      if (line + distance > map.length - 1) continue;

      if (map[line + distance][x] === "#" && map[line + distance][topLeftX] === "#") {
        squaresFound++;
      }
    }
  }
  return squaresFound;
}
async function main() {
  const file = Bun.file("src/data.txt");
  if (!file.size) return console.log("no data to process");

  const lines = (await file.text()).split("\n");

  let result = "not implemented";

  const treeMap: string[][] = [];

  for (const line of lines) {
    treeMap.push(line.split(""));
  }


  let squareCount = 0;
  for (let y = 0; y < treeMap.length; y++) {
    for (let x = 0; x < treeMap[y].length; x++) {
      if (treeMap[y][x] === "#") {
        squareCount += findSquares(x, y, treeMap);
      }
    }
  }



  //  display map
  // for (let i = 0; i < treeMap.length; i++) {
  //   console.log(treeMap[i].map((x) => (x === "#" ? "🌲" : "⬜")).join(""));
  // }

  result = squareCount.toString();
  console.log(result);
}

main();
