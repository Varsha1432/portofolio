// ==== FILTERING ====
const filterButtons = document.querySelectorAll('.filter-buttons button');
const items = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');
    items.forEach(item => {
      if (filter === 'all' || item.getAttribute('data-category') === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ==== LIGHTBOX ====
const lightbox = document.getElementById('lightbox');
const lightboxVideo = lightbox.querySelector('video');

items.forEach(item => {
  item.addEventListener('click', () => {
    const videoSrc = item.querySelector('video').getAttribute('src');
    lightboxVideo.src = videoSrc;
    lightbox.classList.add('active');
  });
});

lightbox.addEventListener('click', () => {
  lightbox.classList.remove('active');
  lightboxVideo.pause();
});