/*
### 직접 해보기 — 소개를 진짜로 바꾸기

**해야 할 일**

1. 앞 실습의 폼 만들기를 그대로 가져오세요. 소개 글을 칸에 미리 담는 것까지요.
2. 폼에 `submit` 리스너를 걸고 기본 동작을 막으세요.
3. 칸의 값을 읽어 앞뒤 공백을 자르세요.
4. 잘라낸 결과가 빈 문자열이면 `빈 칸이라 그대로 뒀어요`를 찍고 끝내세요.
5. 아니면 소개 `<p>`의 글을 그 값으로 바꾸고 `소개를 바꿨어요 — {바뀐 글}`을 찍으세요.
6. 파일 맨 아래에서 처음 소개를 한 줄 찍으세요.

**나와야 할 화면** (페이지를 열었을 때)

```bash
처음 소개 — 프론트엔드를 공부하는 재훈입니다. 오늘도 한 줄씩 성장 중.
```

앞뒤에 공백을 넣어 `러닝하는 프론트엔드 개발자`로 저장하고, 이어서 공백만 넣고 한 번 더 눌러보면 이렇게 이어져요.

```
 소개를 바꿨어요 — 러닝하는 프론트엔드 개발자
 빈 칸이라 그대로 뒀어요
 화면에 보이는 소개 — 러닝하는 프론트엔드 개발자
 주소 /profile.html
```

**확인할 것**: 2번을 빼먹으면 무슨 일이 나는지 꼭 한 번 확인해보세요. 그리고 마지막 줄의 주소가 왜 중요한지도 생각해보세요.
*/

const bio = document.querySelector('section p');

const form = document.createElement("form");
form.innerHTML = `
  <label for="intro-box">한 줄 소개 고치기</label>
  <textarea id="intro-box" rows="2"></textarea>
  <button type="submit" class="btn-primary">저장</button>
`;
bio.after(form);

document.querySelector('section textarea').textContent = bio.textContent;
document.querySelector('#intro-box').value = bio.textContent;

form.addEventListener('submit', event => {
  event.preventDefault();
  const textarea = form.querySelector('#intro-box');

  const text = textarea.value.trim();
  if(text === ""){
    console.log('빈 칸이라 그대로 뒀어요');
    return;

    console.log(`화면에 보이는 소개 - ${bio.textContent}`);
    console.log(`주소 ${window.location.pathname}`);
  }
  
  bio.textContent = text;
  console.log(`소개를 바꿨어요 — ${text}`);
  textarea.value = '';
})

console.log(`처음 소개 - ${bio.textContent}`);