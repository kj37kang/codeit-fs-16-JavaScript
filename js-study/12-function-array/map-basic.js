// 하루치 좋아요 합계를 내주는 함수
const dailyLikes = (day) => {
  let sum = 0;

  for (let post = 1; post <= 3; post++) {
    sum += day * 12 + post * 5;
  }

  return sum;
};

const days = [1, 2, 3, 4, 5, 6, 7];

// 1일차부터 7일차까지의 좋아요 합계를 모두 누적하고 싶음
// const weekLikes = [];
// for(const day of days){
//   weekLikes.push(dailyLikes(day));
// }

const weekLikes = days.map(dailyLikes);

console.log(weekLikes);
// console.log(days);

const numbers = [1,2,3,4,5];

const newNumbers = numbers.map(n => n * n);
console.log(numbers)
console.log(newNumbers)

const nameList = ['피카츄', '라이츄', '파이리', '꼬북이', '구구'];
const greetings = nameList.map(name => name + "안녕하세요");

console.log(greetings);

const h2Names = nameList.map(name => `<h2>${name}</h2>`).join('\n');
console.log(h2Names);