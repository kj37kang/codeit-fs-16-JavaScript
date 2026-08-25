function simpleFor(arr, callback){
  for(const item of arr){
    callback(item);
  }
}

const foodList = ['스시', '짬뽕', '떡볶이', '족발', '파스타'];

simpleFor(foodList, (food) => {
  console.log(food + ' 오이쉬에~');
});

console.log('==================');

function filterEvenArray(numbers){
  const newArray = [];
  for(const n of numbers){
    if(n % 2 === 0){
      newArray.push(n);
    }
  }
  return newArray;
}

function filterArray(array, callback){
  const newArray = [];
  for(const item of array){
    if(callback(item)){
      newArray.push(item);
    }
  }
  return newArray;
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evenNumbers = filterEvenArray(numbers);
const filterdArray = filterArray(numbers, (n) => n % 3 === 0);
console.log(filterdArray);
console.log(numbers);

const filterdArray2 = filterArray(foodList, (food) => food.length === 3);
console.log(filterdArray2);