const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let index = 0;

// Show the slide at given index
function showSlide(n) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === n) {
      slide.classList.add('active');
    }
  });
}

// Next button
nextBtn.addEventListener('click', () => {
  index++;
  if (index >= slides.length) index = 0;
  showSlide(index);
});

// Prev button
prevBtn.addEventListener('click', () => {
  index--;
  if (index < 0) index = slides.length - 1;
  showSlide(index);
});

// Auto-play every 4s
// setInterval(() => {
//   index++;
//   if (index >= slides.length) index = 0;
//   showSlide(index);
// }, 4000);
