const likeCounts = [2100, 88, 1240, 0, 320];

const ascending = likeCounts.sort((a, b) => a - b);
console.log(ascending.join(", "));

const descending = likeCounts.sort((a, b) => b - a);
console.log(descending.join(", "));