const post = {
  username: "yuna",
  caption: "새벽 러닝 🌙",
  likes: 2100,
  hashtags: ["새벽러닝", "한강", "러닝스타그램"],
  hasMoney: true,
  images: {
    src: `/images.jpg`,
    alt: '달리는 사진',
    size: '3MB'
  },
  delete: () => console.log('사진이 삭제됩니다.'),
};

console.log(post.delete);

// console.log(post.hashtags);
// console.log(post.hashtags.length);
// console.log(post.hashtags[0]);

// for (const tag of post.hashtags) {
//   console.log("#" + tag);
// }