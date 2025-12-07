const photos = document.querySelectorAll('.photo');
const overlay = document.querySelector('.fullscreen-overlay');
const fullscreenImg = document.querySelector('.fullscreen-image');
const closeBtn = document.querySelector('.close-btn');

photos.forEach(photo => {
    photo.addEventListener('click', () => {
        const img = photo.querySelector('img');
        const originalSrc = img.getAttribute('src');

        const parts = originalSrc.split('/');
        const filename = parts.pop();

        const newSrc = parts.join('/') + '/fullscreen/' + filename;

        fullscreenImg.src = newSrc;
        overlay.classList.add('active');
    });
});

closeBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
});

overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
        overlay.classList.remove('active');
    }
});

document.getElementById('playMusic').addEventListener('click', () => {
    document.getElementById('bgMusic').play();
});
