const rows = 5;
const pattern = [[1, 4, 6, 4, 1], [1, 3, 3, 1], [1, 2, 1], [1, 1], [1]];
for (let row = 0; row < rows; row++) {
  let output = "";
  for (let padding = 0; padding < row; padding++) {
    output += " ";
  }

  for (let col = 0; col < pattern[row].length; col++) {
    output += pattern[row][col];

    if (col !== pattern[row].length - 1) {
      output += " ";
    }
  }
  console.log(output);
}
