const li = [...document.querySelectorAll('li')];
const section = [...document.querySelectorAll('section')];
const section2li = section[1].querySelectorAll('li');
const findEle = document.querySelector('.post-grid');
const findEles = document.querySelectorAll('.post-grid');

console.log(`화면 전체 li ${li.length}`);
console.log(`게시물 목록 안 li ${section2li.length}`);
console.log(`없는 것 하나 ${findEle}`);
console.log(`없는 것 전부 ${findEles.length}`);