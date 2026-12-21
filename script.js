// Wait for the entire website to load before running the script
document.addEventListener('DOMContentLoaded', () => {
    
    const cycleImages = document.querySelectorAll('.cycle-img');
    
    cycleImages.forEach(img => {
        const folder = img.getAttribute('data-folder');
        const totalPhotos = parseInt(img.getAttribute('data-count'));
        let currentPhoto = 1;
        let hoverInterval; 

        // Function to start the photo cycle
        const startCycle = () => {
            clearInterval(hoverInterval); // Prevent duplicate timers
            hoverInterval = setInterval(() => {
                currentPhoto++;
                if (currentPhoto > totalPhotos) {
                    currentPhoto = 1;
                }
                img.src = `${folder}${currentPhoto}.jpg`; 
            }, 1200);
        };

        // Function to stop and reset the photo cycle
        const stopCycle = () => {
            clearInterval(hoverInterval);
            currentPhoto = 1; 
            img.src = `${folder}1.jpg`; 
        };

        // Desktop triggers
        img.addEventListener('mouseenter', startCycle);
        img.addEventListener('mouseleave', stopCycle);
        
        // Mobile phone triggers (press and hold)
        // {passive: true} ensures scrolling isn't blocked by the touch event
        img.addEventListener('touchstart', startCycle, {passive: true});
        img.addEventListener('touchend', stopCycle);
        img.addEventListener('touchcancel', stopCycle); 
    });
    
});