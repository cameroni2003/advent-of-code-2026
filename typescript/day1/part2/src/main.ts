async function main() {
  const file = Bun.file("src/data.txt");
  if (!file.size) return console.log("no data to process");

  const lines = (await file.text()).split("\n");

  const ids: { [key: string]: number } = {}

  for (const line of lines) {
    if (!line) continue;

    ids[line] = (ids[line] || 0) + 1;

  }


  const idsArray = Object.entries(ids)
  idsArray.sort((a, b) => b[1] - a[1]);
  //console.log("ids", idsArray);
  let result = Number(idsArray[idsArray.length - 1][0]) * Number(idsArray[idsArray.length - 2][0]) * Number(idsArray[idsArray.length - 3][0]);

  console.log(result);
}

main();
