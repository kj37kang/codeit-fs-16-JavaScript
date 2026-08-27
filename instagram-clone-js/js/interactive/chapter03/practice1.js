// 해야 할 일

// 1. `<section>` 둘을 한 줄로 받아 각각 담으세요.
// 2. 통계 목록에 `좋아요 4,120`이라는 `<li>`를 **새로 만들어** 맨 뒤에 붙이세요.
// 3. 통계가 몇 줄이 됐는지와 그 내용을 `·`로 이어 한 줄로 찍으세요.
// 4. 게시물 사진 목록에서 **첫째 `<li>`를 지우세요.**
// 5. 지우기 전 장수와 지운 뒤 장수를 한 줄로 찍으세요.

// **나와야 할 화면**

// 통계 4줄: 게시물 12 · 팔로워 1,240 · 팔로잉 180 · 좋아요 4,120
// 게시물 3장 → 2장

const sections = document.querySelectorAll('section');

const ul = sections[0].querySelector('ul');
const li = sections[0].querySelectorAll('li');
const newLi = document.createElement('li');
newLi.textContent = '좋아요 4,120';
ul.append(newLi);

console.log(sections[0].querySelectorAll('li').length);

li[0].remove();

console.log(sections[0].querySelectorAll('li').length);



// 강사님 풀이
const [firstSect, secondSect] = [...document.querySelectorAll('section')];

const likeListItem = document.createElement('li');
likeListItem.textContent = '좋아요 4,120';

const statisticsUl = firstSect.querySelector('ul');
statisticsUl.append(likeListItem);

// const firstSectListItems = firstSect.querySelectorAll('li');
const [postLi, followerLi, followingLi, likeLi] = [...statisticsUl.children];
console.log(`${statisticsUl.children.length} ${postLi.textContent} ${followerLi.textContent} ${followingLi.textContent} ${likeLi.textContent}`);


const imageSectionUl = secondSect.querySelector('ul');
const beforePostCount = imageSectionUl.children.length;

imageSectionUl.children[0].remove();

const afterPostCount = imageSectionUl.children.length;



// 교안 해설
const [info, gallery] = document.querySelectorAll("section");
const stats = info.querySelector("ul");

const likes = document.createElement("li");
likes.textContent = "좋아요 4,120";
stats.append(likes);

console.log(
  `통계${stats.children.length}줄: ` +
    [...stats.children].map((item) => item.textContent).join(" · "),
);

const shots = gallery.querySelector("ul");
const before = shots.children.length;

shots.querySelector("li").remove();

console.log(`게시물${before}장 →${shots.children.length}장`)