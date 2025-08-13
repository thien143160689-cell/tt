// Gallery change image
const largeImage = document.getElementById('large-image');
const thumbnails = document.querySelectorAll('.thumbnails img');

thumbnails.forEach(img => {
    img.addEventListener('click', () => {
        largeImage.src = img.src;
    });
});

// Scroll effect for header
window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Animation for features when visible
const features = document.querySelectorAll('.feature');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.3 });

features.forEach(feature => {
    observer.observe(feature);
});
