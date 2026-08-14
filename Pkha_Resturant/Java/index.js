let currentIndex = 0;

function moveSlide(direction) {
  const slides = document.querySelectorAll('.carousel-slide');
  const track = document.querySelector('.carousel-track');
  
  currentIndex += direction;
  
  if (currentIndex >= slides.length) {
    currentIndex = 0;
  } else if (currentIndex < 0) {
    currentIndex = slides.length - 1;
  }
  
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
}