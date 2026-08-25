// ~/js-lab/practice1.js
function likesOf(post) {
  return post * 15 + 40;
}

let total = 0;
let best = 0;

for (let post = 1; post <= 5; post++) {
  let likes = likesOf(post);
  total += likes;

  if (likes > best) {
    best = likes
  }
}

console.log("합계 " + total + "개, 최고 " + best + "개");