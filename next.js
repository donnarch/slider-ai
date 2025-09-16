let slides = document.querySelectorAll(".slide");
let prevBtn = document.querySelector(".prev");
let nextBtn = document.querySelector(".next");
let pagination = document.querySelector(".pagination");

let currentIndex = 0;

// Create pagination dots
slides.forEach((_, index) => {
  let dot = document.createElement("span");
  if (index === 0) dot.classList.add("active");
  pagination.appendChild(dot);

  dot.addEventListener("click", () => {
    showSlide(index);
  });
});

let dots = document.querySelectorAll(".pagination span");

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  slides[index].classList.add("active");
  dots[index].classList.add("active");
  currentIndex = index;
}

// Next / Prev
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
});
