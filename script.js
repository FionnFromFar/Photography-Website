// Wait for the entire website to load before running the script
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.album-row-link').forEach((card) => {
        const img = card.querySelector('.cycle-img');
        if (!img) return;

        const folder = img.dataset.folder;
        const total = parseInt(img.dataset.count, 10) || 1;
        const ext = img.dataset.ext || 'jpg';
        let current = 1;
        let timer = null;

        const start = () => {
            clearInterval(timer);
            timer = setInterval(() => {
                current = current >= total ? 1 : current + 1;
                img.src = `${folder}${current}.${ext}`;
            }, 900);
        };

        const stop = () => {
            clearInterval(timer);
            current = 1;
            img.src = `${folder}1.${ext}`;
        };

        card.addEventListener('mouseenter', start);
        card.addEventListener('mouseleave', stop);
        card.addEventListener('touchstart', start, { passive: true });
        card.addEventListener('touchend', stop);
        card.addEventListener('touchcancel', stop);
    });
});