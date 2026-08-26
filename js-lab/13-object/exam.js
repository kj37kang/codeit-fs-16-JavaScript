// # 🧩 객체 배열 & 고차함수 실습 문제

// 오늘 배운 배열, 객체, 그리고 `map`·`filter`·`reduce`·`find`를 연습해볼 수 있도록, 실무에서 정말 자주 쓰이는 **중고거래 플랫폼(판다마켓 스타일) 상품 목록** 데이터로 문제를 준비했어요. 아래 데이터를 그대로 복사해서 사용하시면 됩니다.

// ---

// ## 📦 연습용 데이터

const products = [
  {
    id: 1,
    title: "아이패드 프로 11인치",
    price: 850000,
    category: "전자기기",
    isSold: false,
    favoriteCount: 12, 
    uploadedDaysAgo: 2,
    sellerRating: 4.8
  },
  {
    id: 2,
    title: "가죽 소파 3인용",
    price: 320000,
    category: "가구/인테리어",
    isSold: true,
    favoriteCount: 5, 
    uploadedDaysAgo: 15,
    sellerRating: 4.2
  },
  {
    id: 3,
    title: "나이키 에어포스1",
    price: 65000,
    category: "의류/잡화",
    isSold: false,
    favoriteCount: 8, 
    uploadedDaysAgo: 1,
    sellerRating: 4.9
  },
  {
    id: 4,
    title: "다이슨 청소기",
    price: 280000,
    category: "가전제품",
    isSold: false,
    favoriteCount: 20, 
    uploadedDaysAgo: 4,
    sellerRating: 4.7
  },
  {
    id: 5,
    title: "루이까또즈 가방",
    price: 95000,
    category: "의류/잡화",
    isSold: true,
    favoriteCount: 3, 
    uploadedDaysAgo: 22,
    sellerRating: 3.9
  },
  {
    id: 6,
    title: "책상 겸용 스탠딩 데스크",
    price: 150000,
    category: "가구/인테리어",
    isSold: false, 
    favoriteCount: 14,
    uploadedDaysAgo: 6,
    sellerRating: 4.5
  },
  {
    id: 7,
    title: "닌텐도 스위치",
    price: 220000,
    category: "전자기기",
    isSold: false,
    favoriteCount: 31, 
    uploadedDaysAgo: 0,
    sellerRating: 4.6
  },
  {
    id: 8,
    title: "전기밥솥 쿠쿠",
    price: 90000,
    category: "가전제품",
    isSold: true,
    favoriteCount: 2, 
    uploadedDaysAgo: 30,
    sellerRating: 4.0
  },
  {
    id: 9,
    title: "골프채 풀세트",
    price: 480000,
    category: "스포츠/레저",
    isSold: false,
    favoriteCount: 9, 
    uploadedDaysAgo: 3,
    sellerRating: 4.3
  },
  {
    id: 10,
    title: "캠핑 텐트 4인용",
    price: 130000,
    category: "스포츠/레저",
    isSold: false,
    favoriteCount: 17, 
    uploadedDaysAgo: 5,
    sellerRating: 4.
   },
];

// ---

// ## 🔍 filter만 사용해서 풀기

// ### 문제 1 (⭐)
// 현재 **판매중인** (
// isSold`가 `false`인) 상품만 걸러낸 새 배열을 만들어보세요.

// **힌트**
// - `filter`는 콜백 함수가 `true`를 반환하는 요소들만 모아서 **새 배열**을 반환해요. 원본 `products` 배열은 건드리지 않는다는 점도 확인해보세요.

console.log("문제 1");
const sellingProducts = products.filter(product => product["isSold"] === true);
// console.log(sellingProducts);

// 강사님 풀이
const availableProducts = products.filter(p => !p.isSold);

// ---

// ### 문제 2 (⭐⭐)
// `"전자기기"` 카테고리에 해당하는 상품만 걸러낸 새 배열을 만들어보세요.

// **힌트**
// - 조건은 딱 하나, 
// category` 값이 `"전자기기"`와 일치하는지만 확인하면 돼요.

console.log("문제 2");
const electroProducts = products.filter(product => product["category"] === "전자기기");
// console.log(electroProducts);

// 강사님 풀이
const electronics = products.filter(p => p.category === "전자기기");
electronics.forEach(elec => console.log(elec.title));

// ---

// ### 문제 3 (⭐⭐⭐)
// **판매중**이면서 **찜
// favoriteCount)이 10개 이상**인 상품만 걸러낸 새 배열을 만들어보세요.

// **힌트**
// - 조건이 두 개예요. `filter`의 콜백 함수 안에서 두 조건을 `&&`로 연결해보세요.
// - 실무 팁: 이런 조합 필터링은 실제 쇼핑몰 앱에서 "인기 판매중 상품" 섹션을 만들 때 흔히 쓰는 방식이에요.

console.log("문제 3");
const isHot = product => product["isSold"] === true && product["favoriteCount"] >= 10;
const hotProducts = products.filter(isHot);
// console.log(hotProducts);

// 강사님 풀이
const availablePopularProducts = products.filter(
  p => !p.isSold && p.favoriteCount >= 10
);
availablePopularProducts.forEach(p => console.log(p.title));

// ---

// ## 🔄 map만 사용해서 풀기

// ### 문제 4 (⭐)
// 모든 상품의 **제목
// title)만** 추출한 새 배열을 만들어보세요.

console.log("문제 4");
const productTitles = products.map(product => product["title"]);
// console.log(productTitles);

// 강사님 풀이
const titleList = products.map(p => p.title);
console.log(titleList);

// **힌트**
// - `map`은 배열의 각 요소를 원하는 형태로 **변환**해서 새 배열을 만들어요. 여기서는 객체 전체가 아니라 
// title` 속성값 하나만 뽑아내면 됩니다.

// ---

// ### 문제 5 (⭐⭐)
// 모든 상품의 
// price`에 **판매 수수료 5%를 더한 가격**을 담은 새 배열을 만들어보세요. (숫자만 담긴 배열이면 됩니다)

console.log("문제 5");
const productPricesCommission = products.map(product => product["price"] *1.05);
// console.log(productPricesCommission);

// 강사님 풀이
const priceWithFees = products.map(p => p.price * 1.05);
console.log(priceWithFees);

// **힌트**
// - 
// price * 1.05` 같은 계산식을 콜백 함수 안에서 각 상품마다 적용해보세요.
// - 실무 팁: 이런 패턴은 실제 커머스 서비스에서 "표시 가격에 수수료/부가세를 얹어서 보여주는" 로직과 거의 동일해요.

// ---

// ### 문제 6 (⭐⭐⭐)
// 각 상품을 `{ 제목:
// title, 상태: "판매중" 또는 "판매완료" }` 형태의 **새로운 객체**로 변환한 배열을 만들어보세요. (
// isSold` 값
// 에 따라 상태 문자열이 달라져야 합니다)

console.log("문제 6");
const isSelling = product => {
  const newProduct = {};
  newProduct["제목"] = product["title"];
  if(product["isSold"]){
    newProduct["상태"] = "판매중";
  }else{
    newProduct["상태"] = "판매완료";
  }
  return newProduct;
}
const newProducts = products.map(isSelling);
// console.log(newProducts);

// 강사님 풀이
const productStatusList = products.map(p => ({
    제목: p.title,
    상태: p.isSold ? '판매완료' : '판매중'
  }))
console.log(productStatusList);

// **힌트**
// - `map` 콜백 함수 안에서 조건문(
// isSold`가 `true`인지 아닌지)으로 상태 문자열을 먼저 결정한 다음, 새 객체를 `return` 해보세요.
// - 원본 배열의 상품 개수와 새로 만든 배열의 상품 개수가 항상 같다는 것도 함께 확인해보세요. (`map`의 중요한 특징이에요!)

// ---

// ## ➕ reduce만 사용해서 풀기

// ### 문제 7 (⭐⭐)
// 전체 상품의 
// favoriteCount`(찜 개수)를 모두 더한 **총합**을 구해보세요.

console.log("문제 7");
const sumFavoriteCountFunc = (acc, product) => acc + product["favoriteCount"];
const sumFavoriteCount = products.reduce(sumFavoriteCountFunc, 0);
// console.log(sumFavoriteCount);

// 강사님 풀이
const totalFavoriteCount = products.reduce((acc, p) => {
  return acc + p.favoriteCount
}, 0);
console.log(totalFavoriteCount);

// **힌트**
// - `reduce`의 콜백 함수는 `(누적값, 현재요소)` 형태로 매개변수를 받아요. 누적값에 현재 상품의 
// favoriteCount`를 계속 더해나가면 됩니다.
// - `reduce`의 두 번째 인자로 **초기값(0)**을 꼭 지정해주세요.

// ---

// ### 문제 8 (⭐⭐⭐)
// 전체 상품 중 **가장 비싼 상품의 가격**을 `reduce`로 구해보세요. (`Math.max`는 사용하지 말고, `reduce`의 비교 로직으로 직접 구현해보세요)

console.log("문제 8");
const expensiveProductFunc = (acc, product) => acc["price"] < product["price"] ? product : acc;
const expensiveProduct = products.reduce(expensiveProductFunc, products[0]);
// console.log(expensiveProduct["price"]);

// 강사님 풀이
const highPrice = products.reduce(
  (acc, p) => acc < p.price ? p.price : acc
  , 0
);
console.log(highPrice);

// **힌트**
// - 누적값을 "지금까지 발견한 가장 비싼 가격"이라고 생각해보세요. 매 요소마다 현재 상품의 가격과 누적값을 비교해서, 더 큰 쪽을 다음 누적값으로 넘겨주면 됩니다.
// - 초기값을 0으로 주면 될지, 아니면 첫 번째 상품의 가격으로 주는 게 안전할지도 한번 고민해보세요.

// ---

// ## 🧠 조합해서 풀기

// ### 문제 9 (⭐⭐⭐⭐) — filter + reduce
// `"가구/인테리어"` 카테고리에 속하면서 **판매중인** 상품들의 **가격 총합**을 구해보세요.

console.log("문제 9");
const isSellingFurniture = product => product["category"] === "가구/인테리어" && product["isSold"];
const sellingFurnitureProducts = products.filter(isSellingFurniture);
const sumPriceFunc = (arr, product) => arr + product["price"];
const sumSellingFurnitureProductsPrice = sellingFurnitureProducts.reduce(sumPriceFunc, 0);
// console.log(sumSellingFurnitureProductsPrice);

// 강사님 풀이
const funitureTotal = products
  .filter(p => p.category === "가구/인테리어" && !p.isSold)
  .reduce((acc, p) => acc + p.price, 0);
console.log(funitureTotal);


// **힌트**
// - 먼저 `filter`로 조건에 맞는 상품들만 걸러낸 새 배열을 만든 다음, 그 결과 배열에 `reduce`를 이어서 사용해보세요.
// - 메서드를 이어서 쓸 때는 `.filter(...).reduce(...)`처럼 점(`.`)으로 계속 연결할 수 있다는 것도 기억해두세요.

// ---

// ### 문제 10 (⭐⭐⭐⭐⭐) — find + filter + map
// 아래 순서대로 진행하는 함수를 만들어보세요.

// 1. 
// id`가 `4`인 상품을 `find`로 찾아서, 그 상품의 
// category` 값을 확인합니다.
// 2. 방금 찾은 카테고리와 **같은 카테고리**에 속하면서, **판매중인** 상품들만 `filter`로 걸러냅니다.
// 3. 걸러진 상품들의 **제목만** `map`으로 뽑아서 최종 배열로 반환합니다.

console.log("문제 10");
const id4 = products.find(product => product["id"] === 4);
const isSellingLikeId4 = product => product["category"] === id4.category && product["isSold"];
const sellingLikeId4Products = products.filter(isSellingLikeId4);
const sellingLikeId4ProductsTitle = sellingLikeId4Products.map(product => product["title"]);
console.log(sellingLikeId4ProductsTitle);

// 강사님 풀이
const foundProduct = products.find(p => p.id === 4);
const filterdTitleList = products.filter(
  p => p.category === foundProduct.category
  && !p.isSold
).map(p => p.title);

// **힌트**
// - `find`는 조건에 맞는 **첫 번째 요소 하나**만 반환해요. `filter`처럼 배열 전체를 반환하지 않는다는 차이를 꼭 기억하세요.
// - 세 단계를 한 번에 작성하려 하지 말고, 먼저 각 단계를 **별도의 변수**에 담아 순서대로 처리한 뒤, 마지막에 메서드 체이닝(`.filter(...).map(...)`)으로 합쳐보는 것도 좋은 연습이 됩니다.
// - 실무 팁: "이 상품과 같은 카테고리의 다른 판매중 상품 추천" 같은 기능은 실제 쇼핑몰 상세페이지 하단에서 정말 흔하게 볼 수 있는 패턴이에요.