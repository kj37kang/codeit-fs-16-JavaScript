const post = {
  username: "yuna",
  caption: "새벽 러닝 🌙",
  likes: 2100,
};

// console.log(post["username"]);

// const key = "likes";
// console.log(post[key]);
// console.log(post.key);

for(const x in post){
  console.log(x, post[x]);
}