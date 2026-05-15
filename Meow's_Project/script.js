document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Sticky Header Logic ---
    const stickyHeader = document.getElementById('sticky-header');
    const heroSection = document.getElementById('hero-section');

    // Use Intersection Observer to detect when hero section is out of view
    const observerOptions = {
        root: null,
        threshold: 0,
        rootMargin: "-80px 0px 0px 0px" // Offset by header height
    };

    const headerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If hero section is not intersecting (scrolled past), show sticky header
            if (!entry.isIntersecting) {
                stickyHeader.classList.add('visible');
                stickyHeader.setAttribute('aria-hidden', 'false');
            } else {
                stickyHeader.classList.remove('visible');
                stickyHeader.setAttribute('aria-hidden', 'true');
            }
        });
    }, observerOptions);

    if (heroSection) {
        headerObserver.observe(heroSection);
    }

    // --- 2. Carousel Logic ---
    const track = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');

    if (track && prevBtn && nextBtn) {
        const scrollAmount = 350; // Approximate card width + gap

        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        // Optional: Update button states based on scroll position (disable prev at start, etc.)
        track.addEventListener('scroll', () => {
            // Disable prev button if at start
            if (track.scrollLeft <= 0) {
                prevBtn.style.opacity = '0.5';
                prevBtn.style.cursor = 'not-allowed';
            } else {
                prevBtn.style.opacity = '1';
                prevBtn.style.cursor = 'pointer';
            }

            // Disable next button if at end
            if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 1) {
                nextBtn.style.opacity = '0.5';
                nextBtn.style.cursor = 'not-allowed';
            } else {
                nextBtn.style.opacity = '1';
                nextBtn.style.cursor = 'pointer';
            }
        });

        // Initialize button states
        track.dispatchEvent(new Event('scroll'));
    }

    // --- 3. Zoom Hover Effect Logic ---
    const zoomCards = document.querySelectorAll('.card-image-wrapper');
    const zoomViewer = document.getElementById('zoom-viewer');
    const zoomViewerImg = document.getElementById('zoom-viewer-img');

    zoomCards.forEach(card => {
        const cursor = card.querySelector('.zoom-cursor');
        
        card.addEventListener('mouseenter', (e) => {
            const highResImageSrc = card.getAttribute('data-zoom');
            if (highResImageSrc && zoomViewerImg) {
                zoomViewerImg.src = highResImageSrc;
                zoomViewer.classList.add('active');
            }
        });

        card.addEventListener('mousemove', (e) => {
            // Move the custom cursor inside the card
            if (cursor) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Center the cursor
                cursor.style.left = `${x - 30}px`;
                cursor.style.top = `${y - 30}px`;
                cursor.style.position = 'absolute';
            }

            // Calculate percentage of mouse position across the card
            if (zoomViewer.classList.contains('active')) {
                const rect = card.getBoundingClientRect();
                const xPercent = (e.clientX - rect.left) / rect.width;
                const yPercent = (e.clientY - rect.top) / rect.height;

                // Move the zoomed image inversely to mouse position to create a pan effect
                // The image is scaled to 1.5, so we can translate it from -25% to +25%
                // using transform-origin is smoother
                zoomViewerImg.style.transformOrigin = `${xPercent * 100}% ${yPercent * 100}%`;
            }
        });

        card.addEventListener('mouseleave', () => {
            zoomViewer.classList.remove('active');
            setTimeout(() => {
                zoomViewerImg.src = ''; // Clear source after fade out
            }, 300);
        });
    });

    // --- 4. Form Validation ---
    const form = document.getElementById('catalogue-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            // Simulate form submission
            btn.textContent = 'Sending...';
            btn.style.opacity = '0.8';
            
            setTimeout(() => {
                btn.textContent = 'Catalogue Requested!';
                btn.style.backgroundColor = '#10B981'; // Green
                btn.style.borderColor = '#10B981';
                form.reset();
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.borderColor = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1000);
        });
    }
});
