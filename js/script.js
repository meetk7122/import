document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            const icon = mobileBtn.querySelector('i');
            if (navLinks.classList.contains('show')) {
                icon.classList.remove('ph-list');
                icon.classList.add('ph-x');
            } else {
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            }
        });
    }

    // Interactive Scroll Animations using Intersection Observer
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after animating in to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // Make current nav link active based on URL
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        // Skip CTA buttons if any
        if (item.classList.contains('nav-cta')) return;
        
        if (item.getAttribute('href') === currentPage) {
            item.classList.add('active');
        }
    });
    
    // Auto-clone marquee content for endless scrolling
    const marqueeWrapper = document.querySelector('.marquee-wrapper');
    const marqueeContent = document.querySelector('.marquee-content');
    
    if (marqueeWrapper && marqueeContent) {
        // Clone it once to ensure continuous flow
        const clone = marqueeContent.cloneNode(true);
        marqueeWrapper.appendChild(clone);
    }
});
