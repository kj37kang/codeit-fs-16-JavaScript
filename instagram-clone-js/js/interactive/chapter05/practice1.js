/*
### 직접 해보기 — 사진 세 장을 리스너 하나로

**해야 할 일**

1. 게시물 사진들을 감싸고 있는 `<ul>`을 하나 찾으세요. 두 번째 `<section>` 안에 있어요.
2. `<li>` 들에 몇 번째인지를 `data-seat`라는 이름으로 미리 적어두세요. 반복문 한 바퀴면 돼요.
3. `<ul>` 한 곳에만 클릭 리스너를 거세요.
4. 걸어둔 함수에서 `closest`로 눌린 `<li>`를 찾고, 못 찾으면 아무것도 하지 마세요.
5. 찾았으면 `data-seat` 값과 그 안 `<img>`의 `alt`를 함께 찍으세요.

**나와야 할 화면** (페이지를 열었을 때)

```
사진 3장을 리스너 1개로 받아요
```

첫 번째, 세 번째 사진을 차례로 누르고 마지막에 「게시물」 제목을 눌러보면 이렇게 이어져요.

```
 1번째 사진 · 한강에서 찍은 노을 사진
 3번째 사진 · 주말에 다녀온 등산 사진
 (제목을 눌렀을 때는 아무것도 안 찍혀요)
```

**확인할 것**: 4번의 `closest`가 없으면 무슨 일이 나는지 생각해보세요. 제목을 눌렀을 때 `event.target`은 무엇일까요?
*/

// 1.
// const secondSectionUl = document.querySelector('section:nth-of-type(2) ul');
const feedGridContainer = document.querySelector('.feed-grid-container');

// 2.
// secondSectionUl.querySelectorAll('li').forEach((li, idx) => {
//   li.setAttribute('data-seat', `${idx + 1}번째 사진`);
// })
[...feedGridContainer.children].forEach((liTag, idx) => {
  liTag.setAttribute('data-seat', idx + 1);
  // liTag.dataset.seat = idx + 1;
})

// 3.
// secondSectionUl.addEventListener('click', event => {
//   const clickLi = event.target.closest('li');

//   if(clickLi)
//     console.log(`${clickLi.dataset.seat} ${clickLi.querySelector('img').alt}`);
// })
feedGridContainer.addEventListener('click', event => {
  const liTag = event.target.closest('li');

  if(!liTag) return;

  console.log(`${liTag.dataset.seat}번째 사진  · ${liTag.querySelector('img').alt}`);
})