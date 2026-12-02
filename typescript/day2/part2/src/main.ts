async function main() {
  const file = Bun.file("src/data.txt");
  if (!file.size) return console.log("no data to process");

  var waypointStr = "oygbvr";

  const lines = (await file.text()).split("\n");
  const line = lines[0];
  let result = line;

  let place = waypointStr[0];
  let movement = 0;
  let workingWaypoints = waypointStr;

  for (const char of line) {
    let index;
    do {
      index = workingWaypoints.indexOf(char);

      if (index !== -1) {
        movement += index + 1;
        place = char
        workingWaypoints = workingWaypoints.slice(index + 1);
      }
      else
        workingWaypoints += waypointStr;
      console.log(`char: ${char}, index: ${index}, movement: ${movement}`, workingWaypoints);
    }
    while (index == -1)
  }

  console.log(movement);
}

main();
