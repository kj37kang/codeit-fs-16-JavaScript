const upload = (name, ms, reason) =>
  new Promise((resolve, reject) => setTimeout(() => {
    if (reason === "") {
      resolve(name);
    } else {
      reject(`${name} (${reason})`);
    }
  }, ms));

const uploadOne = async () => {
  const name = await upload("중요한 사진", 400, "용량 초과");

  console.log(`올렸어요 —${name}`);
  console.log("로딩 표시를 지웠어요");
};

uploadOne();