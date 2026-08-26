const post = {
  username: "jaehoon",
  caption: "오늘 한강 노을 실화냐 🌇",
  likes: 1240
};

const postLine = ({username, likes}) => `${username}, 좋아요 ${likes}개`;

console.log(postLine(post));

// const postLine = ({ username, likes }) => `${username} · 좋아요${likes}개`;
// const captionLine = ({ caption }) => `${caption}`;

// console.log(postLine(post));
// console.log(captionLine(post));