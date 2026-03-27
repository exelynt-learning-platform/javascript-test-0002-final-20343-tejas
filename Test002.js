const pattern_size = 5;
for (let i = pattern_size - 1; i >= 0; i--) {
  let row = "";
  let num = 1;
  for (let space = 0; space < pattern_size - i - 1; space++) {
    row += " ";
  }
  for (let j = 0; j <= i; j++) {
    row += num;

    if (j < i) {
      row += " ";
    }
    num = (num * (i - j)) / (j + 1);
  }
  console.log(row);
}
