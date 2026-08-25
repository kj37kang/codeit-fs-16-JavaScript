let found = false;
let answer = "못 찾았어요";

for (let day = 1; day <= 3; day++) {
  for (let post = 1; post <= 5; post++) {
    let likes = day * 20 + post * 15;
    if (likes >= 100) {
      answer = day + "일차 " + post + "번";
      found = true;
      break;
    }
  }

  if (found) {
    break;
  }
}

console.log("처음 100개를 넘긴 게시물: " + answer);