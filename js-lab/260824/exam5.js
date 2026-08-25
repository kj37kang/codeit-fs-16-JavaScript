// ## 🔴 문제 5 (난이도 ⭐⭐⭐⭐⭐) — 소수 개수 세기 (중첩 반복문 + 함수 조합)

// **절차적 코드**

function isPrime(num){
  if (num < 2) {
    return false;
  }

  for (let divisor = 2; divisor < num; divisor++) {
    if (num % divisor === 0) {
      return false;
    }
  }

  return true;
}

function countPrimes(min, max){
  let primeCount = 0;

  for (let num = min; num <= max; num++) {
    if (isPrime(num)) {
      primeCount++;
      console.log(num + "은(는) 소수입니다.");
    }
  }

  return primeCount;
}

console.log("소수 개수: " + countPrimes(2, 20));

// **미션**
// 이번엔 한 단계 더 나아가서, **함수 안에서 다른 함수를 호출하는 구조**를 연습해볼게요.
// 1. 어떤 숫자 하나가 소수인지 아닌지 **판별만** 하는 함수를 하나 만들어보세요.
// 2. 어떤 범위(min~max) 안의 소수 개수를 세는 함수를 또 하나 만들고, 그 안에서 1번 함수를 반복 호출하도록 만들어보세요.

// **힌트**
// - "숫자 하나가 소수인지 판별"과 "범위 안의 소수를 세는 것"은 서로 다른 역할이에요. 문제 4에서 연습한 감각을 여기서도 그대로 적용해보세요.
// - 소수 판별 함수는 매개변수를 몇 개 받아야 할까요? (숫자 하나면 충분하겠죠?) 그리고 결과는 참/거짓(`true`/`false`)으로 return하는 게 자연스러워요.
// - 범위를 세는 함수 안에서 반복문을 돌리다가, 소수 판별 함수를 호출한 **결과값을 조건문에 바로 활용**해보세요. 예를 들면 `if (판별함수(num)) { ... }` 같은 형태가 가능할지 고민해보세요.
// - 원래 코드에 있던 이중 for문(중첩 반복문) 중 안쪽 for문은 소수 판별 함수 안으로, 바깥쪽 for문은 개수를 세는 함수 안으로 들어가면 자연스러운 그림이 나올 거예요.