const tags = ["한강", "노을", "한강", "러닝", "한강", "노을"];

const counts = {};

for (const tag of tags) {
  counts[tag] = (counts[tag] ?? 0) + 1;
}

console.log(counts);

for (const pair of Object.entries(counts)) {
  console.log("#" + pair[0] + " " + pair[1] + "번");
}