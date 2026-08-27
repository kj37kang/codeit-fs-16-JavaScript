/*
### 직접 해보기 — 프로필 게시물을 데이터로 다시 그리기

**해야 할 일**

1. 사진 다섯 장을 담은 배열을 만드세요. 각 항목에는 `image`와 `alt`가 들어가요. 주소는 `https://picsum.photos/seed/postN/300/300` 모양으로 짓고, 설명은 자유롭게 쓰세요.
2. 둘째 `<section>`의 `<ul>`을 찾아 담으세요.
3. 지우기 전 장수를 찍으세요.
4. 안에 있는 `<li>`를 **전부 지우고**, 지운 뒤 장수를 찍으세요.
5. 배열을 돌면서 `<li>`와 `<img>`를 만들어 붙이세요. `src`와 `alt`를 둘 다 채우세요.
6. 다시 그린 뒤 장수와, 모든 사진의 `alt`를 `/`로 이어 찍으세요.

**나와야 할 화면** — 설명은 여러분이 지은 것으로 나옵니다.

지우기 전 3장
지운 뒤 0장
다시 그린 뒤 5장
새벽 한강 산책로 사진 / 가로등이 켜진 밤길 사진 / 한강에서 찍은 노을 사진 / 카페에서 마신 커피 사진 / 운동장 트랙 사진

**확인할 것**: 둘째 줄이 `0장`이어야 하는데, 여기가 `3장`이면 지우기가 안 된 거라 마지막에 여덟 장이 나와요. 오늘 배운 그 사고예요.
*/

// 1.
const postGridImages = [
  { image: 'https://picsum.photos/seed/post1/300/300', alt: '새벽 한강 산책로 사진' },
  { image: 'https://picsum.photos/seed/post2/300/300', alt: '가로등이 켜진 밤길 사진' },
  { image: 'https://picsum.photos/seed/post3/300/300', alt: '한강에서 찍은 노을 사진' },
  { image: 'https://picsum.photos/seed/post4/300/300', alt: '카페에서 마신 커피 사진' },
  { image: 'https://picsum.photos/seed/post5/300/300', alt: '운동장 트랙 사진' },
];

// 2.
// const [section1, section2] = document.querySelectorAll('section');
// const section2Ul = section2.querySelector('ul');
const section2Ul = document.querySelectorAll('section')[1].querySelector('ul');

// 3.
console.log(`지우기 전 ${section2Ul.querySelectorAll('li').length}장`);

// 4.
section2Ul.querySelectorAll('li').forEach(li => {li.remove()});
console.log(`지운 뒤 ${section2Ul.querySelectorAll('li').length}장`);

// 5. 배열을 돌면서 `<li>`와 `<img>`를 만들어 붙이세요. `src`와 `alt`를 둘 다 채우세요.
// for(let i = 0; i < postGridImages.length; i++){
//   const newLi = document.createElement('li');
//   const newImg = document.createElement('img');
//   newImg.setAttribute('src', postGridImages[i].image);
//   newImg.setAttribute('alt', postGridImages[i].alt);
//   newLi.append(newImg);
//   section2Ul.append(newLi);
// }
// for...of로 바꿔볼 것
// for(const postGridImage of postGridImages){
//   const newLi = document.createElement('li');
//   const newImg = document.createElement('img');
//   newImg.setAttribute('src', postGridImage.image);
//   newImg.setAttribute('alt', postGridImage.alt);
//   newLi.append(newImg);
//   section2Ul.append(newLi);
// }
// forEach로 바꿔볼 것
postGridImages.forEach((postGridImage) => {
  const newLi = document.createElement('li');
  const newImg = document.createElement('img');
  newImg.setAttribute('src', postGridImage.image);
  newImg.setAttribute('alt', postGridImage.alt);
  newLi.append(newImg);
  section2Ul.append(newLi);
})

// 6.다시 그린 뒤 장수와, 모든 사진의 `alt`를 `/`로 이어 찍으세요.
console.log(`다시 그린 뒤 ${section2Ul.querySelectorAll('li').length}장`);
const list = [...section2Ul.querySelectorAll('li img')];
console.log(list.map((img) => img.getAttribute('alt')).join(' / '));