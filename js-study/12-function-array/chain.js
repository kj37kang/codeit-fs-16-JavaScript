const dailyLikes = (day) => {
  let sum = 0;

  for (let post = 1; post <= 3; post++) {
    sum += day * 12 + post * 5;
  }

  return sum;
};

const isPopular = (likes) => likes >= 100;

const days = [1, 2, 3, 4, 5, 6, 7];

// const results = days.map(dailyLikes);
// console.log(results);

// const results2 = results.filter(likes => likes >= 200);
// console.log(results2);

const sum = days
  .map(dailyLikes)
  .filter(likes => likes >= 200)
  .reduce((acc, cur) => acc + cur, 0);
console.log(sum);

// console.log(days.map(dailyLikes));
// console.log(days.map(dailyLikes).filter(isPopular));
// console.log(days.map(dailyLikes).filter(isPopular).reduce((acc, likes) => acc + likes, 0));