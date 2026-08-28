/*
### 직접 해보기 — 프로필에 소개 고치는 칸 만들기

프로필의 한 줄 소개 아래에 그 소개를 고칠 수 있는 폼을 만들어봅시다.

**해야 할 일**

1. 소개 `<p>`를 찾으세요. 첫 번째 `<section>` 안에 있어요.
2. `<form>`을 하나 만들고 그 안에 라벨·`<textarea>`·제출 버튼을 넣으세요. 버튼 클래스는 `btn-primary`로요.
3. 라벨과 입력칸을 `intro-box`라는 이름으로 이어주세요.
4. 만든 폼을 소개 `<p>` **바로 뒤**에 붙이세요.
5. 입력칸에 지금 소개 글을 미리 담아두세요.
6. 입력칸 이름, 라벨이 가리키는 이름, 그 이름을 가진 요소가 페이지에 몇 개인지를 찍으세요.

**나와야 할 화면** (페이지를 열었을 때)

```
입력칸 이름 intro-box
라벨이 가리키는 이름 intro-box
페이지에 그 이름을 가진 요소 1개
```

라벨을 눌러보면 커서가 칸으로 들어가고, 칸에는 원래 소개 글이 들어 있어요.

**확인할 것**: 6번의 마지막 줄이 왜 중요한지 생각해보세요. 이 숫자가 2가 되는 순간 무슨 일이 나나요?
*/

const bio = document.querySelector('section p');
// const bioFormShell = `
//   <form>
//     <label for="intro-box">소개 변경하기</label>
//     <textarea id="intro-box"></textarea>
//     <button class=btn-primary"">변경</button>
//   </form>
// `

const form = document.createElement("form");
form.innerHTML = `
  <label for="intro-box">한 줄 소개 고치기</label>
  <textarea id="intro-box" rows="2"></textarea>
  <button type="submit" class="btn-primary">저장</button>
`;
intro.after(form);

// document.querySelector('section').innerHTML += bioFormShell;
bio.after(form);

document.querySelector('section textarea').textContent = bio.textContent;
document.querySelector('#intro-box').value = bio.textContent;