const slider = document.querySelector('.slider');
const slides = Array.from(document.querySelectorAll('.slide'));
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentIndex = 0;
const slideCount = slides.length;

function goToSlide(index) {
  slider.style.transform = `translateX(-${index * 100}%)`;
}

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slideCount) % slideCount;
  goToSlide(currentIndex);
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slideCount;
  goToSlide(currentIndex);
});

// Autoplay (optional)
setInterval(() => {
  currentIndex = (currentIndex + 1) % slideCount;
  goToSlide(currentIndex);
}, 5000);
