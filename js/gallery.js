document.addEventListener('DOMContentLoaded', () => {
    // Gallery Lightbox functionality
    const galleryItems = document.querySelectorAll('.gallery-item');
    const body = document.body;

    let lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.classList.add('lightbox');
    document.body.appendChild(lightbox);

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            lightbox.classList.add('active');
            body.classList.add('no-scroll');
            const img = document.createElement('img');
            img.src = item.src;
            img.alt = item.alt;
            while (lightbox.firstChild) {
                lightbox.removeChild(lightbox.firstChild);
            }
            lightbox.appendChild(img);
        });
    });

    lightbox.addEventListener('click', e => {
        if (e.target !== e.currentTarget) return;
        lightbox.classList.remove('active');
        body.classList.remove('no-scroll');
    });



    // Customer Reviews Carousel functionality
    const reviewsCarousel = document.querySelector('.reviews-carousel');
    const reviewItems = document.querySelectorAll('.review-item');

    if (reviewsCarousel && reviewItems.length > 0) {
        let currentIndex = 0;
        const itemWidth = reviewItems[0].clientWidth + 30; // Item width + gap

        // Add navigation buttons (dynamically or pre-existing in HTML)
        const carouselNav = document.createElement('div');
        carouselNav.classList.add('carousel-nav');
        carouselNav.innerHTML = `
            <button class="carousel-prev">&#10094;</button>
            <button class="carousel-next">&#10095;</button>
        `;
        reviewsCarousel.parentElement.insertBefore(carouselNav, reviewsCarousel.nextSibling);

        const prevButton = document.querySelector('.carousel-prev');
        const nextButton = document.querySelector('.carousel-next');

        const updateCarousel = () => {
            reviewsCarousel.scrollTo({
                left: currentIndex * itemWidth,
                behavior: 'smooth'
            });
        };

        prevButton.addEventListener('click', () => {
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : reviewItems.length - 1;
            updateCarousel();
        });

        nextButton.addEventListener('click', () => {
            currentIndex = (currentIndex < reviewItems.length - 1) ? currentIndex + 1 : 0;
            updateCarousel();
        });


    }
});