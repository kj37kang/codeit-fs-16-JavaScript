let max = 5;
let empty = "";
let star = "";

for (let i = 1; i <= max; i++) {
  empty = "";
  for (let e = 1; e <= (max - i); e++) {
    empty += " "
  }

  star += "*"
  console.log(empty + star);
}

console.log(i)