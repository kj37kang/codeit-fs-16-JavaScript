const uploadPromise = new Promise((resolve) => {
  setTimeout(() => {
    const resultMessage = '업로드에 성공했어요!';
    resolve(resultMessage);
  }, 600);
});

console.log(uploadPromise);