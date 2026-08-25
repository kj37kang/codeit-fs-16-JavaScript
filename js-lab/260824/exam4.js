// ## 🟡 문제 4 (난이도 ⭐⭐⭐⭐) — 뒤섞인 로직 분리하기

// **절차적 코드**

function calculateAverage(korean, english, math){
  let total = korean + english + math;
  let average = total / 3;

  return average;
}

function gradeFunc(average){
  let grade;

  if (average >= 90) {
    grade = "A";
  } else if (average >= 80) {
    grade = "B";
  } else if (average >= 70) {
    grade = "C";
  } else {
    grade = "F";
  }

  return grade;
}

function notifyGrade(korean, english, math){
  const average = calculateAverage(korean, english, math);

  console.log("평균 점수: " + average);
  console.log("학점: " + gradeFunc(average));
}

notifyGrade(85, 90, 78);

// **미션**
// 이 코드는 사실 "평균 계산"과 "학점 판정"이라는 **서로 다른 두 가지 일**이 한 덩어리로 뭉쳐 있어요. 이걸 **함수 2개**(또는 원한다면 출력까지 포함해서 3개)로 분리해보세요.

// **힌트**
// - 함수 하나가 여러 일을 동시에 하고 있다면, "이 함수의 역할을 한 문장으로 설명할 수 있는가?"를 기준으로 쪼개보세요. (이걸 프로그래밍 용어로 **단일 책임 원칙**이라고 불러요 — 함수 하나는 딱 한 가지 책임만 지는 게 좋다는 뜻이에요.)
// - 평균을 구하는 함수는 국어/영어/수학 점수를 매개변수로 받아서 평균값을 **return**하면 될 것 같아요.
// - 학점을 판정하는 함수는 무엇을 매개변수로 받아야 할까요? 점수 3개를 다시 받아야 할까요, 아니면 평균을 구하는 함수의 **결과값을 받아서** 처리하면 될까요? 함수끼리 결과를 주고받는 흐름을 한번 그려보세요.