document.addEventListener('DOMContentLoaded', () => {
    const galleryImgs = Array.from(document.querySelectorAll('.photo-grid img'));
    if (!galleryImgs.length) return;

    // Build lightbox DOM once
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = `
        <button class="lightbox-close" type="button" aria-label="Close">✕</button>
        <button class="lightbox-btn lightbox-prev" type="button" aria-label="Previous photo">‹</button>
        <img class="lightbox-img" alt="">
        <button class="lightbox-btn lightbox-next" type="button" aria-label="Next photo">›</button>
        <div class="lightbox-counter"></div>
    `;
    document.body.appendChild(overlay);

    const lightImg = overlay.querySelector('.lightbox-img');
    const counter = overlay.querySelector('.lightbox-counter');
    const btnPrev = overlay.querySelector('.lightbox-prev');
    const btnNext = overlay.querySelector('.lightbox-next');
    const btnClose = overlay.querySelector('.lightbox-close');

    let currentIndex = 0;
    let touchStartX = 0;
    let touchStartY = 0;

    function render(index) {
        currentIndex = (index + galleryImgs.length) % galleryImgs.length;
        const source = galleryImgs[currentIndex];
        lightImg.src = source.currentSrc || source.src;
        lightImg.alt = source.alt || '';
        counter.textContent = `${currentIndex + 1} / ${galleryImgs.length}`;
    }

    function open(index) {
        render(index);
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    }

    function close() {
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
    }

    galleryImgs.forEach((img, idx) => {
        img.addEventListener('click', () => open(idx));
    });

    btnPrev.addEventListener('click', (e) => { e.stopPropagation(); render(currentIndex - 1); });
    btnNext.addEventListener('click', (e) => { e.stopPropagation(); render(currentIndex + 1); });
    btnClose.addEventListener('click', (e) => { e.stopPropagation(); close(); });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });

    document.addEventListener('keydown', (e) => {
        if (!overlay.classList.contains('is-open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') render(currentIndex - 1);
        if (e.key === 'ArrowRight') render(currentIndex + 1);
    });

    // Swipe navigation on touch screens
    overlay.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    overlay.addEventListener('touchend', (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) render(currentIndex + 1);
            else render(currentIndex - 1);
        }
    }, { passive: true });
});