// --- Zoom effect for images ---
const images = document.querySelectorAll('.zoom-img');

images.forEach(img => {
    img.addEventListener('mouseenter', () => {
        img.classList.add('zoomed');
    });

    img.addEventListener('mouseleave', () => {
        img.classList.remove('zoomed');
    });
});

// --- Simple decoration for About link ---
const aboutLink = document.getElementById('about-link');

aboutLink.addEventListener('click', () => {
    alert("This page helps you learn English in a simple and fun way!");
});
