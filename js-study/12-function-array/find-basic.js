const weekLikes = [66, 102, 138, 174, 210, 246, 282];
const isPopular = (likes) => likes >= 100;

console.log(weekLikes.find(likes => likes >= 150));

// console.log(weekLikes.find(isPopular));
// console.log(weekLikes.filter(isPopular));
// console.log(weekLikes.find((likes) => likes >= 1000));