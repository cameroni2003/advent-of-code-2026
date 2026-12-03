
function findSquares(topLeftX: number, line: number, map: string[][]): number {
  let squaresFound = 0;
  for (let y = line; y < map.length; y++) {
    for (let x = topLeftX + 1; x < map[0].length; x++) {
      //  don't check starting point
      if (y == line && x == topLeftX) continue;

      if (map[y][x] === "#") {
        const xDistance = x - topLeftX;
        const yDistance = y - line;

        const mapPoint1Y = y + xDistance;
        const mapPoint1X = x - yDistance;
        const mapPoint1 = map[mapPoint1Y]?.[mapPoint1X];

        const mapPoint2Y = line + xDistance;
        const mapPoint2X = topLeftX - yDistance;
        const mapPoint2 = map[mapPoint2Y]?.[mapPoint2X];

        if (mapPoint1 === "#" && mapPoint2 === "#") {
          squaresFound++;
          // //  display map
          // for (let i = 0; i < map.length; i++) {
          //   let row = "";
          //   for (let j = 0; j < map[i].length; j++) {
          //     if (i == line && j == topLeftX) {
          //       row += "1";
          //     } else if (i == y && j == x) {
          //       row += "2";
          //     }
          //     else if (i == mapPoint1Y && j == mapPoint1X) {
          //       row += "3";
          //     }
          //     else if (i == mapPoint2Y && j == mapPoint2X) {
          //       row += "4";
          //     }
          //     else {
          //       row += map[i][j];
          //     }
              
          //   }
          //   console.log(row);
          // }
          // console.log("")
        }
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



  // //  display map
  // for (let i = 0; i < treeMap.length; i++) {
  //   console.log(treeMap[i].map((x) => (x === "#" ? "🌲" : "⬜")).join(""));
  // }

  result = squareCount.toString();
  console.log(result);
}

main();
