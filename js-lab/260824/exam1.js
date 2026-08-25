// ## 🟢 문제 1 (난이도 ⭐) — 성인 여부 판별

// **절차적 코드**

// 방법 1
function checkAdult(age){
  const ADULT_AGE_THRESHOLD = 19;

  if (age >= ADULT_AGE_THRESHOLD) {
    console.log("성인입니다.");
  } else {
    console.log("미성년자입니다.");
  }
}

checkAdult(22);

// 방법 2
function checkAdult2(age){
  const ADULT_AGE_THRESHOLD = 19;

  if (age >= ADULT_AGE_THRESHOLD) {
    return "성인입니다."
  } else {
    return "미성년자입니다."
  }
}

console.log(checkAdult2(22))

// **미션**
// 위 코드를 함수로 리팩토링해보세요. 나이가 바뀌어도 코드를 수정하지 않고, 함수만 다시 호출하면 결과를 확인할 수 있어야 합니다.

// **힌트**
// - `age`라는 변수를 그대로 함수 밖에 둘 필요가 있을까요? 함수의 **매개변수**로 넘겨보세요.
// - 함수 안에서 바로 `console.log`를 찍기보다, 판별 결과를 문자열로 **return** 하고 호출하는 쪽에서 출력하는 방식도 연습해보세요. (둘 중 편한 방식으로 먼저 해보고, 시간 되면 둘 다 시도해봐도 좋아요)
// - 함수 이름은 어떤 동작을 하는지 드러나게 지어보세요 (예: `checkAdult` 같은 식).