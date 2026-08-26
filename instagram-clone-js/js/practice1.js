const qsH1 = document.querySelector('h1');
const gebtnH1 = document.getElementsByTagName('h1')[0];

console.log(`${qsH1.tagName}와 ${gebtnH1.tagName}은 ${qsH1 === gebtnH1}`);

const qsImg = document.querySelector('main section:first-child img');
const qsaImg = document.querySelectorAll('img')[0];

console.log(`${qsImg.tagName}와 ${qsaImg.tagName}는 ${qsImg === qsaImg}`);

const test = document;
console.log(document.documentElement);