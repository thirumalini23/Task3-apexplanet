const images = [
  "https://picsum.photos/id/1015/600/350",
  "https://picsum.photos/id/1016/600/350",
  "https://picsum.photos/id/1018/600/350",
  "https://picsum.photos/id/1024/600/350",
  "https://picsum.photos/id/1035/600/350"
];

let currentIndex = 0;

const carouselImage = document.getElementById('carouselImage');
const dotsContainer = document.getElementById('dotsContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Create dots
images.forEach((_, index) => {
  const dot = document.createElement('span');
  dot.className = 'dot';
  if (index === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(index));
  dotsContainer.appendChild(dot);
});

function updateCarousel() {
  carouselImage.style.opacity = 0;
  setTimeout(() => {
    carouselImage.src = images[currentIndex];
    carouselImage.style.opacity = 1;
  }, 150);

  document.querySelectorAll('.dot').forEach((dot, index) => {
    dot.classList.toggle('active', index === currentIndex);
  });
}

function goToSlide(index) {
  currentIndex = index;
  updateCarousel();
}

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateCarousel();
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateCarousel();
});

// Auto-rotate every 4 seconds
setInterval(() => {
  currentIndex = (currentIndex + 1) % images.length;
  updateCarousel();
}, 4000);