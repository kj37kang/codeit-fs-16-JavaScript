function myOwnRecipe4(callback) {
  console.log('===== 나만의 레시피 ====');
  console.log('# 아래에 당신의 레시피를 알려주세요.');
  callback();
  console.log('===== 멋진 레시피네요! ====');
}

myOwnRecipe4(() => {
  console.log('1. 물 넣어');
  let a = 100;
  console.log('2. 소스를 부으세요: ' + a + 'ml만큼');
});