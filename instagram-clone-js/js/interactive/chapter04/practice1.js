// 1.
const sectionImages = document.querySelectorAll('section:nth-of-type(2) li img');

// 2.
sectionImages.forEach((imgTag, idx) => {
  imgTag.addEventListener('click', (event) => {
    // 3.
    // console.log(`${idx + 1}번째 사진 · ${imgTag.alt}`);

    const pushed = event.target.textContent;
    const attached = event.currentTarget.textContent;

    console.log(`눌린 것${pushed} · 리스너를 붙인 것${attached} · 둘이 같은가${event.target === event.currentTarget}`);

  })
})