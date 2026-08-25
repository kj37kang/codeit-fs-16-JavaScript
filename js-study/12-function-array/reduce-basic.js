const weekLikes = [66, 102, 138, 174, 210, 246, 282];

let total = 0;

for (const likes of weekLikes) {
  total += likes;
}

// 구문 예제
const sum = weekLikes.reduce((a, b) => {
  console.log(`a: ${a}, b: ${b}`);
  return a + b; // 다음 번 reduce의 a값
}, 0); // 첫 a의 값

// console.log("반복문으로 " + total + "개");

// const sum = weekLikes.reduce((acc, likes) => acc + likes, 0);

console.log("reduce 로 " + sum + "개");