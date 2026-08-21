console.log("## 🟢 하 (기초 난이도)")

console.log("**1. 순서대로 출력하기**")
// `1`부터 `10`까지의 숫자를 순서대로 한 줄씩 콘솔에 출력해보세요.
for(let i = 1; i <= 10; i++){
  console.log(i);
}

console.log("**2. 거꾸로 출력하기**")
// `10`부터 `1`까지 숫자를 거꾸로(감소하며) 한 줄씩 콘솔에 출력해보세요.
for(let i = 10; i >= 1; i--){
  console.log(i);
}

console.log("**3. 짝수만 출력하기**")
// `1`부터 `20`까지 숫자 중 짝수만 출력해보세요. (단, `if`문은 사용하지 말고, 반복문의 증가값을 조절해서 해결해보세요)
for(let i = 1; i <= 20; i += 2){
  console.log(i + 1);
}

console.log("## 🟡 중 (중급 난이도)")

console.log("**1. 1부터 100까지의 합**")
// `1`부터 `100`까지의 정수를 모두 더한 값을 구하고, 최종 합계를 콘솔에 출력해보세요.
let sumNum = 0;

for(let i = 1; i <= 100; i++){
  sumNum += i;
}

console.log(sumNum);

console.log("**2. 제곱의 합**")
// `1`부터 `10`까지 각 숫자의 제곱(`n * n`)을 모두 더한 값을 구하고, 콘솔에 출력해보세요.
let squareNum = 0;

for(let i = 1; i <= 10; i++){
  squareNum += i * i;
}

console.log(squareNum);

console.log("**3. 5의 팩토리얼 구하기**")
// `1`부터 `5`까지 숫자를 차례대로 곱해서 `5!` (5 팩토리얼, 즉 1×2×3×4×5)의 결과값을 구하고 출력해보세요.\\
let factorial = 1;

for(let i = 1; i <= 5; i++){
  factorial *= i;
}

console.log(factorial);

console.log("## 🔴 상 (고급 난이도)")

console.log("**1. 합과 곱을 동시에 구하기**")
// `1`부터 `5`까지 숫자에 대해, 합계와 곱을 각각 다른 변수에 누적시켜 계산한 뒤 두 결과를 모두 출력해보세요.
let h1Sum = 0;
let h1Factorial = 1;

for(let i = 1; i <= 5; i++){
  h1Sum += i;
  h1Factorial *= i
}

console.log(h1Sum, h1Factorial)

console.log("**2. 피보나치 수열 만들기**")
// 피보나치 수열(앞의 두 수를 더해서 다음 수를 만드는 수열: 0, 1, 1, 2, 3, 5, 8 …)의 처음 10개 항을 for문만으로 구해서 순서대로 출력해보세요. (배열을 사용하지 않고, 변수 몇 개만 활용해서 값을 갱신해나가야 해요)
let a = 0;
let b = 1;

for(let i = 1; i <= 10; i++){
  let fibonacci = a;
  a = b;
  b = a + fibonacci;

  console.log(fibonacci);
}

console.log("**3. 특정 단 구구단 출력하기**")
// `7단` 구구단(7×1부터 7×9까지)을 for문을 이용해서 `7 x 1 = 7` 형식으로 출력해보세요.

let level = 7;

for(let i = 1; i <= 9; i++){
  console.log(`${level} x ${i} = ${level * i}`);
}