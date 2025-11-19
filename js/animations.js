document.addEventListener('DOMContentLoaded', () => {
    // Burger menu functionality
    const burgerMenu = document.querySelector('.burger-menu');
    const navLinks = document.querySelector('.nav-links');
    const navBar = document.querySelector('.nav-bar');

    burgerMenu.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        burgerMenu.classList.toggle('toggle');
    });

    // Close nav when a link is clicked (for mobile)
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('nav-active')) {
                navLinks.classList.remove('nav-active');
                burgerMenu.classList.remove('toggle');
            }
        });
    });

    // GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero section animations
    gsap.from('.hero-content h1', { opacity: 0, y: 50, duration: 1, delay: 0.5, ease: 'power3.out' });
    gsap.from('.hero-content .tagline', { opacity: 0, y: 50, duration: 1, delay: 0.7, ease: 'power3.out' });
    gsap.from('.hero-content .cta-button', { opacity: 0, y: 50, duration: 1, delay: 0.9, ease: 'power3.out' });
    gsap.from('.main-header', { y: -100, duration: 0.8, ease: 'power3.out' });

    // General section entrance animation
    gsap.utils.toArray('section:not(#hero)').forEach(section => {
        gsap.from(section, {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'bottom top',
                toggleActions: 'play none none reverse',
            }
        });
        gsap.from(section.querySelectorAll('h2, h3, .feature-item, .specs-card, .gallery-item, .pricing-card, .review-item, .faq-item, p, .cta-button'), {
            opacity: 0,
            y: 30,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: section,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
            }
        });
    });

    // Parallax effect for hero section (optional, if needed)
    gsap.to('.hero-3d-model', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
        }
    });

    // FAQ Accordion functionality
    document.querySelectorAll('.faq-item h3').forEach(faqHeader => {
        faqHeader.addEventListener('click', () => {
            const faqItem = faqHeader.parentElement;
            const isActive = faqItem.classList.toggle('active');
            faqHeader.setAttribute('aria-expanded', isActive);
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});