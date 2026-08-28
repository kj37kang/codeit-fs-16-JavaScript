const feed = document.querySelector('main');

feed.addEventListener('click', (event) => {
  console.log('main의 클릭 이벤트 발생');
  console.log(event.target);
  console.log(event.currentTarget);
});