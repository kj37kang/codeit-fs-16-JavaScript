const caption = document.querySelector("figcaption");
console.log("캡션 글자:", caption.textContent);

const username = document.querySelector(".post-header p");
console.log("작성자:", username.textContent);

caption.textContent = "새벽 러닝 🌙";
username.textContent = "삼다수";
// console.log("바꾼 뒤:", caption.textContent);