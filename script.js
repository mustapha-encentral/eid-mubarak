// Create twinkling stars in the background
function createStars() {
  const starsContainer = document.getElementById('stars');
  const starCount = 80;

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.classList.add('star');

    const size = Math.random() * 3 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
    star.style.animationDelay = Math.random() * 5 + 's';

    starsContainer.appendChild(star);
  }
}

// Add subtle parallax effect on mouse move
function initParallax() {
  document.addEventListener('mousemove', (e) => {
    const lanterns = document.querySelectorAll('.lantern');
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    lanterns.forEach((lantern, index) => {
      const factor = (index + 1) * 0.5;
      lantern.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });
}

// Intersection Observer for scroll animations
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.card, .dua-section, .footer').forEach((el) => {
    observer.observe(el);
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  createStars();
  initParallax();
  initScrollAnimations();
});
