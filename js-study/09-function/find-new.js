let found = false;
let answer = "못 찾았어요";

function findHotPost(){
  for (let day = 1; day <= 3; day++) {
    for (let post = 1; post <= 5; post++) {
      let likes = day * 20 + post * 15;
      if (likes >= 100) {
        return day + '일자' + post + '번'
      }
    }
  }
  return "못 찾았어요"
}

console.log("처음 100개를 넘긴 게시물: " + findHotPost());