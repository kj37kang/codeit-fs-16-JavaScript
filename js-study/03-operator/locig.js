// const isLoggedIn = true;
// const isPrivate = false;

// console.log(isLoggedIn && isPrivate);
// console.log(isLoggedIn || isPrivate);
// console.log(!isPrivate);
// console.log(!isLoggedIn);

const isLoggedIn = true;
const isPrivate = true;
const isFollowing = false;

console.log(isLoggedIn && (!isPrivate || isFollowing));