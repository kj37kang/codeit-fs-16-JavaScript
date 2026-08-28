const buttons = document.querySelectorAll('.icon-btn');

// console.log(buttons);

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    console.log('버튼이 눌렸어요!');
  });
});