const post = { username: "dahye", caption: "밤 산책", likes: 88 };
const tagCounts =	{ 러닝: 3, 노을: 2, 한강: 2 };

const {username, caption, likes} = post;

console.log(`${username} · 좋아요 ${likes}개
  ${caption}}`);


for (const [tag, count] of Object.entries(tagCounts)) {
  console.log(`#${tag}${count}번`);
}