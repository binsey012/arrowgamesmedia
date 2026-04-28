/**
 * Arrow Games Media - Advanced Lazy Loading & Scroll Effects
 * Optimized performance with Intersection Observer API
 */

(function() {
    'use strict';

    // ========================================
    // LAZY LOADING IMAGES
    // ========================================
    
    const lazyLoadImages = () => {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {
                        // Fade in effect
                        img.style.opacity = '0';
                        img.style.transition = 'opacity 0.6s ease-in-out';
                        
                        img.src = src;
                        img.onload = () => {
                            img.style.opacity = '1';
                            img.classList.add('loaded');
                            img.removeAttribute('data-src');
                        };
                        
                        observer.unobserve(img);
                    }
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });

        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    };

    // ========================================
    // SCROLL-TRIGGERED ANIMATIONS
    // ========================================
    
    const scrollAnimations = () => {
        const animateObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    
                    // Add stagger effect for children
                    const children = entry.target.querySelectorAll('.animate-child');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('animated');
                        }, index * 100);
                    });
                }
            });
        }, {
            rootMargin: '-100px 0px',
            threshold: 0.1
        });

        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach(el => animateObserver.observe(el));
    };

    // ========================================
    // PARALLAX SCROLL EFFECT
    // ========================================
    
    const parallaxEffect = () => {
        const parallaxElements = document.querySelectorAll('.parallax-element');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const speed = element.getAttribute('data-speed') || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    };

    // ========================================
    // REVEAL ELEMENTS ON SCROLL
    // ========================================
    
    const revealOnScroll = () => {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '-50px 0px',
            threshold: 0.15
        });

        const revealElements = document.querySelectorAll('.reveal');
        revealElements.forEach(el => revealObserver.observe(el));
    };

    // ========================================
    // FADE IN SECTIONS
    // ========================================
    
    const fadeSections = () => {
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-active');
                }
            });
        }, {
            rootMargin: '-80px 0px',
            threshold: 0.1
        });

        const sections = document.querySelectorAll('.fade-in-section');
        sections.forEach(section => fadeObserver.observe(section));
    };

    // ========================================
    // PROGRESSIVE BLUR EFFECT FOR IMAGES
    // ========================================
    
    const progressiveBlur = () => {
        const blurObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.style.filter = 'blur(0px)';
                    img.style.transform = 'scale(1)';
                    blurObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '0px',
            threshold: 0.1
        });

        const blurImages = document.querySelectorAll('.blur-load');
        blurImages.forEach(img => {
            img.style.filter = 'blur(10px)';
            img.style.transform = 'scale(1.05)';
            img.style.transition = 'filter 0.8s ease, transform 0.8s ease';
            blurObserver.observe(img);
        });
    };

    // ========================================
    // SMOOTH SCROLL WITH EASING
    // ========================================
    
    const smoothScrollLinks = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href !== '#' && href !== '') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });
    };

    // ========================================
    // COUNTER ANIMATION ON SCROLL
    // ========================================
    
    const animateCounters = () => {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-purecounter-end'));
                    const duration = parseInt(counter.getAttribute('data-purecounter-duration')) * 1000;
                    const start = parseInt(counter.getAttribute('data-purecounter-start'));
                    
                    let current = start;
                    const increment = (target - start) / (duration / 16);
                    
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    
                    requestAnimationFrame(updateCounter);
                }
            });
        }, {
            threshold: 0.5
        });

        document.querySelectorAll('.purecounter').forEach(counter => {
            counterObserver.observe(counter);
        });
    };

    // ========================================
    // CARD HOVER TILT EFFECT
    // ========================================
    
    const cardTiltEffect = () => {
        const cards = document.querySelectorAll('.card, .element-item');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    };

    // ========================================
    // SCROLL PROGRESS INDICATOR
    // ========================================
    
    const scrollProgressBar = () => {
        const progressBar = document.getElementById('scrollProgress');
        if (!progressBar) return;
        
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.pageYOffset / windowHeight) * 100;
            progressBar.style.width = scrolled + '%';
        });
    };

    // ========================================
    // INITIALIZE ALL EFFECTS
    // ========================================
    
    const init = () => {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                document.body.classList.add('page-loaded');
                lazyLoadImages();
                scrollAnimations();
                parallaxEffect();
                revealOnScroll();
                fadeSections();
                progressiveBlur();
                smoothScrollLinks();
                animateCounters();
                cardTiltEffect();
                scrollProgressBar();
            });
        } else {
            document.body.classList.add('page-loaded');
            lazyLoadImages();
            scrollAnimations();
            parallaxEffect();
            revealOnScroll();
            fadeSections();
            progressiveBlur();
            smoothScrollLinks();
            animateCounters();
            cardTiltEffect();
            scrollProgressBar();
        }
    };

    // Start the magic
    init();
})();
