// script.js
// ============================================
// SR College - HOTEL MANAGEMENT COLLEGE
// Premium Interactive Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // PAGE LOADER
    // ============================================
    const pageLoader = document.getElementById('pageLoader');
    
    window.addEventListener('load', function() {
        setTimeout(() => {
            pageLoader.classList.add('hidden');
        }, 1800);
    });

    // ============================================
    // NAVIGATION SCROLL EFFECT
    // ============================================
    const navbar = document.getElementById('navbar');
    let lastScrollY = window.scrollY;
    
    function handleNavScroll() {
        const currentScrollY = window.scrollY;
        
        // Add/remove scrolled class
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
    }
    
    window.addEventListener('scroll', handleNavScroll, { passive: true });

    // ============================================
    // MOBILE HAMBURGER MENU
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ============================================
    // ACTIVE NAV LINK ON SCROLL
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink, { passive: true });

    // ============================================
    // HERO SLIDER
    // ============================================
    const heroSlides = document.querySelectorAll('.hero-slide');
    const heroDots = document.querySelectorAll('.hero-dot');
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 6000; // 6 seconds per slide
    
    function goToSlide(index) {
        // Remove active from all
        heroSlides.forEach(slide => slide.classList.remove('active'));
        heroDots.forEach(dot => dot.classList.remove('active'));
        
        // Add active to current
        heroSlides[index].classList.add('active');
        heroDots[index].classList.add('active');
        
        currentSlide = index;
    }
    
    function nextSlide() {
        const next = (currentSlide + 1) % heroSlides.length;
        goToSlide(next);
    }
    
    function startSlider() {
        slideInterval = setInterval(nextSlide, slideDuration);
    }
    
    function stopSlider() {
        clearInterval(slideInterval);
    }
    
    // Dot navigation
    heroDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopSlider();
            goToSlide(index);
            startSlider();
        });
    });
    
    // Start slider
    startSlider();

    // ============================================
    // ANIMATED COUNTERS
    // ============================================
    const counters = document.querySelectorAll('[data-count]');
    let counted = false;
    
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const frameRate = 60;
        const totalFrames = (duration / 1000) * frameRate;
        const increment = target / totalFrames;
        
        let current = 0;
        let frame = 0;
        
        const timer = setInterval(() => {
            frame++;
            current += increment;
            
            if (frame >= totalFrames) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 1000 / frameRate);
    }
    
    // Intersection Observer for counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                counted = true;
                counters.forEach(counter => animateCounter(counter));
            }
        });
    }, { threshold: 0.3 });
    
    if (counters.length > 0) {
        const statsSection = counters[0].closest('.hero-stats') || counters[0].closest('.stats-section');
        if (statsSection) {
            counterObserver.observe(statsSection);
        }
    }

    // ============================================
    // SCROLL REVEAL ANIMATION
    // ============================================
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: unobserve after reveal
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    });
    
    revealElements.forEach(el => revealObserver.observe(el));

    // ============================================
    // BACK TO TOP BUTTON
    // ============================================
    const backToTop = document.getElementById('backToTop');
    
    function toggleBackToTop() {
        if (window.scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
    
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // PARALLAX EFFECT FOR HERO
    // ============================================
    const heroBg = document.querySelector('.hero-slider');
    
    function parallaxEffect() {
        if (heroBg && window.scrollY < window.innerHeight) {
            const scrolled = window.scrollY;
            heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
        }
    }
    
    window.addEventListener('scroll', parallaxEffect, { passive: true });

    // ============================================
    // MARQUEE PAUSE ON HOVER
    // ============================================
    const marqueeTrack = document.getElementById('marqueeTrack');
    
    if (marqueeTrack) {
        marqueeTrack.addEventListener('mouseenter', () => {
            marqueeTrack.style.animationPlayState = 'paused';
        });
        
        marqueeTrack.addEventListener('mouseleave', () => {
            marqueeTrack.style.animationPlayState = 'running';
        });
    }

    // ============================================
    // NAVBAR HIDE/SHOW ON SCROLL (Optional)
    // ============================================
    let ticking = false;
    
    function updateNavbar() {
        const currentScrollY = window.scrollY;
        
        // Hide navbar when scrolling down, show when scrolling up
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
        ticking = false;
    }
    
    // Uncomment below for hide/show navbar on scroll
    /*
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }, { passive: true });
    */

    // ============================================
    // TOUCH SWIPE FOR HERO SLIDER (Mobile)
    // ============================================
    let touchStartX = 0;
    let touchEndX = 0;
    const heroSection = document.querySelector('.hero');
    
    heroSection.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    heroSection.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            stopSlider();
            
            if (diff > 0) {
                // Swipe left - next slide
                const next = (currentSlide + 1) % heroSlides.length;
                goToSlide(next);
            } else {
                // Swipe right - previous slide
                const prev = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
                goToSlide(prev);
            }
            
            startSlider();
        }
    }

    // ============================================
    // KEYBOARD NAVIGATION FOR HERO
    // ============================================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            const heroInView = isElementInViewport(heroSection);
            
            if (heroInView) {
                stopSlider();
                
                if (e.key === 'ArrowLeft') {
                    const prev = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
                    goToSlide(prev);
                } else {
                    const next = (currentSlide + 1) % heroSlides.length;
                    goToSlide(next);
                }
                
                startSlider();
            }
        }
    });
    
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // ============================================
    // PERFORMANCE: Pause animations when tab hidden
    // ============================================
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopSlider();
        } else {
            startSlider();
        }
    });

    // ============================================
    // CONSOLE GREETING
    // ============================================
    console.log('%c🏨SR College  of Hotel Management', 'color: #c9a96e; font-size: 20px; font-weight: bold;');
    console.log('%cShaping Future Hospitality Leaders', 'color: #1e3a5f; font-size: 14px;');

}); // End DOMContentLoaded
/* ============================================
   PLACEMENTS PAGE - ADDITIONAL JAVASCRIPT
   Royal Institute of Hotel Management
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // TESTIMONIALS SLIDER
    // ============================================
    const testimonialsTrack = document.querySelector('.testimonials-track');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');
    const dots = document.querySelectorAll('.testimonial-dots .dot');

    let currentTestimonial = 0;
    let autoSlideInterval;
    const totalTestimonials = testimonialCards.length;

    function getCardsPerView() {
        return window.innerWidth > 768 ? 2 : 1;
    }

    function updateSlider() {
        const cardsPerView = getCardsPerView();
        const cardWidth = 100 / cardsPerView;
        const maxSlide = totalTestimonials - cardsPerView;

        // Clamp currentTestimonial
        if (currentTestimonial > maxSlide) currentTestimonial = maxSlide;
        if (currentTestimonial < 0) currentTestimonial = 0;

        testimonialsTrack.style.transform = `translateX(-${currentTestimonial * cardWidth}%)`;

        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentTestimonial);
        });
    }

    function nextTestimonial() {
        const cardsPerView = getCardsPerView();
        const maxSlide = totalTestimonials - cardsPerView;
        currentTestimonial = currentTestimonial >= maxSlide ? 0 : currentTestimonial + 1;
        updateSlider();
    }

    function prevTestimonial() {
        const cardsPerView = getCardsPerView();
        const maxSlide = totalTestimonials - cardsPerView;
        currentTestimonial = currentTestimonial <= 0 ? maxSlide : currentTestimonial - 1;
        updateSlider();
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextTestimonial, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Event listeners
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            stopAutoSlide();
            prevTestimonial();
            startAutoSlide();
        });

        nextBtn.addEventListener('click', () => {
            stopAutoSlide();
            nextTestimonial();
            startAutoSlide();
        });
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoSlide();
            currentTestimonial = index;
            updateSlider();
            startAutoSlide();
        });
    });

    // Pause on hover
    const sliderContainer = document.querySelector('.testimonials-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
    }

    // Start auto-slide
    startAutoSlide();

    // Update on resize
    window.addEventListener('resize', () => {
        updateSlider();
    });

    // ============================================
    // RECRUITER MARQUEE SPEED CONTROL
    // ============================================
    const recruiterMarquee = document.getElementById('recruiterMarquee');

    if (recruiterMarquee) {
        // Pause on hover
        recruiterMarquee.addEventListener('mouseenter', () => {
            recruiterMarquee.style.animationPlayState = 'paused';
        });

        recruiterMarquee.addEventListener('mouseleave', () => {
            recruiterMarquee.style.animationPlayState = 'running';
        });
    }

    // ============================================
    // PROGRESS BAR ANIMATION (Training Cell)
    // ============================================
    const progressBars = document.querySelectorAll('.cell-progress-bar');
    let progressAnimated = false;

    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !progressAnimated) {
                progressAnimated = true;
                progressBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 200);
                });
            }
        });
    }, { threshold: 0.3 });

    const cellSection = document.querySelector('.placement-cell-section');
    if (cellSection) {
        progressObserver.observe(cellSection);
    }

    // ============================================
    // CAMPAIGN CARD INTERACTION
    // ============================================
    const campaignCards = document.querySelectorAll('.campaign-card');

    campaignCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // ============================================
    // ABROAD CARD INTERACTION
    // ============================================
    const abroadCards = document.querySelectorAll('.abroad-card');

    abroadCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const countries = this.querySelectorAll('.country-tag');
            countries.forEach((tag, index) => {
                setTimeout(() => {
                    tag.style.transform = 'scale(1.05)';
                }, index * 50);
            });
        });

        card.addEventListener('mouseleave', function() {
            const countries = this.querySelectorAll('.country-tag');
            countries.forEach(tag => {
                tag.style.transform = 'scale(1)';
            });
        });
    });

    // ============================================
    // RECRUITER CARD 3D TILT EFFECT
    // ============================================
    const recruiterCards = document.querySelectorAll('.recruiter-card');

    recruiterCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.03)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });

    // ============================================
    // STATS MINI COUNTER ANIMATION
    // ============================================
    const miniCounters = document.querySelectorAll('.stat-mini-number[data-count]');
    let miniCounted = false;

    function animateMiniCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const frameRate = 60;
        const totalFrames = (duration / 1000) * frameRate;
        const increment = target / totalFrames;

        let current = 0;
        let frame = 0;

        const timer = setInterval(() => {
            frame++;
            current += increment;

            if (frame >= totalFrames) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 1000 / frameRate);
    }

    const miniCounterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !miniCounted) {
                miniCounted = true;
                miniCounters.forEach(counter => animateMiniCounter(counter));
            }
        });
    }, { threshold: 0.3 });

    if (miniCounters.length > 0) {
        const statsSubGrid = miniCounters[0].closest('.stats-sub-grid');
        if (statsSubGrid) {
            miniCounterObserver.observe(statsSubGrid);
        }
    }

    // ============================================
    // TOUCH SWIPE FOR TESTIMONIALS (Mobile)
    // ============================================
    let touchStartX = 0;
    let touchEndX = 0;

    if (sliderContainer) {
        sliderContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        sliderContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleTestimonialSwipe();
        }, { passive: true });
    }

    function handleTestimonialSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            stopAutoSlide();
            if (diff > 0) {
                nextTestimonial();
            } else {
                prevTestimonial();
            }
            startAutoSlide();
        }
    }

    // ============================================
    // CONSOLE GREETING
    // ============================================
    console.log('%c🏨 Royal Institute - Placements Page', 'color: #c9a96e; font-size: 20px; font-weight: bold;');
    console.log('%cYour Gateway to Global Hospitality Careers', 'color: #1e3a5f; font-size: 14px;');

}); // End DOMContentLoaded
/* ============================================
   COURSES PAGE - ADDITIONAL JAVASCRIPT
   SR College of Hotel Management
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // FAQ ACCORDION
    // ============================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
            this.setAttribute('aria-expanded', !isActive);
        });
    });

    // ============================================
    // COURSE CARD INTERACTION
    // ============================================
    const courseCards = document.querySelectorAll('.course-card');

    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const careerTags = this.querySelectorAll('.career-tags span');
            careerTags.forEach((tag, index) => {
                setTimeout(() => {
                    tag.style.transform = 'scale(1.05)';
                }, index * 50);
            });
        });

        card.addEventListener('mouseleave', function() {
            const careerTags = this.querySelectorAll('.career-tags span');
            careerTags.forEach(tag => {
                tag.style.transform = 'scale(1)';
            });
        });
    });

    // ============================================
    // LEARN MORE BUTTON INTERACTION
    // ============================================
    const learnMoreBtns = document.querySelectorAll('.btn-learn');

    learnMoreBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const course = this.getAttribute('data-course');
            const courseNames = {
                'dhm': 'Diploma in Hotel Management (DHM)',
                'adhm': 'Advanced Diploma in Hotel Management (ADHM)',
                'pgdhm': 'Post Graduation Diploma in Hotel Management (PGDHM)'
            };
            alert('Detailed syllabus and curriculum for ' + courseNames[course] + ' will be available for download soon!');
        });
    });

    // ============================================
    // PRACTICAL CARD INTERACTION
    // ============================================
    const practicalCards = document.querySelectorAll('.practical-card');

    practicalCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // ============================================
    // CAREER CARD 3D TILT EFFECT
    // ============================================
    const careerCards = document.querySelectorAll('.career-card');

    careerCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ============================================
    // FAQ KEYBOARD NAVIGATION
    // ============================================
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach((question, index) => {
        question.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }

            // Arrow key navigation
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const next = faqQuestions[index + 1];
                if (next) next.focus();
            }
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prev = faqQuestions[index - 1];
                if (prev) prev.focus();
            }
        });
    });

    // ============================================
    // CONSOLE GREETING
    // ============================================
    console.log('%c🏨 SR College - Courses Page', 'color: #c9a96e; font-size: 20px; font-weight: bold;');
    console.log('%cExplore World-Class Hospitality Programs', 'color: #1e3a5f; font-size: 14px;');

}); // End DOMContentLoaded
/* ============================================
   CAMPUS PAGE - ADDITIONAL JAVASCRIPT
   SR College of Hotel Management
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // GALLERY LIGHTBOX
    // ============================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let currentImageIndex = 0;
    const galleryImages = [];

    // Collect gallery data
    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        const title = item.querySelector('h4')?.textContent || '';
        galleryImages.push({
            src: img.src,
            alt: img.alt,
            title: title
        });

        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });

    function openLightbox(index) {
        currentImageIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateLightbox() {
        const image = galleryImages[currentImageIndex];
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = image.title;
    }

    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        updateLightbox();
    }

    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightbox();
    }

    // Event listeners
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        nextImage();
    });
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        prevImage();
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });

    // Touch swipe for lightbox
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) nextImage();
            else prevImage();
        }
    }, { passive: true });

    // ============================================
    // EVENTS SLIDER
    // ============================================
    const eventsTrack = document.querySelector('.events-track');
    const eventSlides = document.querySelectorAll('.event-slide');
    const eventsPrev = document.getElementById('eventsPrev');
    const eventsNext = document.getElementById('eventsNext');
    const eventsDots = document.querySelectorAll('.events-dots .dot');

    let currentEvent = 0;
    let eventsAutoSlide;
    const totalEvents = eventSlides.length;

    function getEventsPerView() {
        return window.innerWidth > 768 ? 2 : 1;
    }

    function updateEventsSlider() {
        const perView = getEventsPerView();
        const slideWidth = 100 / perView;
        const maxSlide = totalEvents - perView;

        if (currentEvent > maxSlide) currentEvent = maxSlide;
        if (currentEvent < 0) currentEvent = 0;

        eventsTrack.style.transform = `translateX(-${currentEvent * slideWidth}%)`;

        eventsDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentEvent);
        });
    }

    function nextEvent() {
        const perView = getEventsPerView();
        const maxSlide = totalEvents - perView;
        currentEvent = currentEvent >= maxSlide ? 0 : currentEvent + 1;
        updateEventsSlider();
    }

    function prevEvent() {
        const perView = getEventsPerView();
        const maxSlide = totalEvents - perView;
        currentEvent = currentEvent <= 0 ? maxSlide : currentEvent - 1;
        updateEventsSlider();
    }

    function startEventsAutoSlide() {
        eventsAutoSlide = setInterval(nextEvent, 5000);
    }

    function stopEventsAutoSlide() {
        clearInterval(eventsAutoSlide);
    }

    if (eventsPrev && eventsNext) {
        eventsPrev.addEventListener('click', () => {
            stopEventsAutoSlide();
            prevEvent();
            startEventsAutoSlide();
        });

        eventsNext.addEventListener('click', () => {
            stopEventsAutoSlide();
            nextEvent();
            startEventsAutoSlide();
        });
    }

    eventsDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopEventsAutoSlide();
            currentEvent = index;
            updateEventsSlider();
            startEventsAutoSlide();
        });
    });

    const eventsSlider = document.querySelector('.events-slider');
    if (eventsSlider) {
        eventsSlider.addEventListener('mouseenter', stopEventsAutoSlide);
        eventsSlider.addEventListener('mouseleave', startEventsAutoSlide);
    }

    startEventsAutoSlide();

    window.addEventListener('resize', updateEventsSlider);

    // ============================================
    // HOSTEL CARD INTERACTION
    // ============================================
    const hostelCards = document.querySelectorAll('.hostel-card');

    hostelCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // ============================================
    // ACTIVITY CARD 3D TILT
    // ============================================
    const activityCards = document.querySelectorAll('.activity-card');

    activityCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ============================================
    // TRAINING CARD INTERACTION
    // ============================================
    const trainingCards = document.querySelectorAll('.training-card');

    trainingCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // ============================================
    // FACILITY CARD INTERACTION
    // ============================================
    const facilityCards = document.querySelectorAll('.facility-card');

    facilityCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // ============================================
    // STATS MINI COUNTER ANIMATION
    // ============================================
    const miniCounters = document.querySelectorAll('.stat-mini-number[data-count]');
    let miniCounted = false;

    function animateMiniCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const frameRate = 60;
        const totalFrames = (duration / 1000) * frameRate;
        const increment = target / totalFrames;

        let current = 0;
        let frame = 0;

        const timer = setInterval(() => {
            frame++;
            current += increment;

            if (frame >= totalFrames) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 1000 / frameRate);
    }

    const miniCounterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !miniCounted) {
                miniCounted = true;
                miniCounters.forEach(counter => animateMiniCounter(counter));
            }
        });
    }, { threshold: 0.3 });

    if (miniCounters.length > 0) {
        const statsSubGrid = miniCounters[0].closest('.stats-sub-grid');
        if (statsSubGrid) {
            miniCounterObserver.observe(statsSubGrid);
        }
    }

    // ============================================
    // TOUCH SWIPE FOR EVENTS (Mobile)
    // ============================================
    let eventsTouchStartX = 0;

    if (eventsSlider) {
        eventsSlider.addEventListener('touchstart', (e) => {
            eventsTouchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        eventsSlider.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].screenX;
            const diff = eventsTouchStartX - touchEndX;

            if (Math.abs(diff) > 50) {
                stopEventsAutoSlide();
                if (diff > 0) nextEvent();
                else prevEvent();
                startEventsAutoSlide();
            }
        }, { passive: true });
    }

    // ============================================
    // CONSOLE GREETING
    // ============================================
    console.log('%c🏨 Royal Institute - Campus Life Page', 'color: #c9a96e; font-size: 20px; font-weight: bold;');
    console.log('%cExperience World-Class Hospitality Education', 'color: #1e3a5f; font-size: 14px;');

}); // End DOMContentLoaded
/* ============================================
   ADMISSIONS PAGE - ADDITIONAL JAVASCRIPT
   SR College of Hotel Management
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // DOWNLOAD BROCHURE
    // ============================================
    window.downloadBrochure = function(e) {
        e.preventDefault();
        alert('Brochure download will be available soon! Please contact our admissions team for immediate assistance.');
    };

    // ============================================
    // LEARN MORE BUTTON INTERACTION
    // ============================================
    const learnMoreBtns = document.querySelectorAll('.btn-learn');

    learnMoreBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const course = this.getAttribute('data-course');
            const courseNames = {
                'dhm': 'Diploma in Hotel Management (DHM)',
                'adhm': 'Advanced Diploma in Hotel Management (ADHM)',
                'pgdhm': 'Post Graduation Diploma in Hotel Management (PGDHM)'
            };
            alert('Detailed syllabus and curriculum for ' + courseNames[course] + ' will be available for download soon!');
        });
    });

    // ============================================
    // ADMISSION INQUIRY FORM - WEB3FORMS INTEGRATION
    // ============================================
    const admissionForm = document.getElementById('admissionForm');
    const submitBtn = document.getElementById('submitBtn');
    const formSuccess = document.getElementById('formSuccess');
    const formError = document.getElementById('formError');

    if (admissionForm) {
        admissionForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            // Validate form
            if (!validateForm()) {
                return;
            }

            // Show loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // Get form data
            const formData = new FormData(admissionForm);
            const data = Object.fromEntries(formData);

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (response.ok && result.success) {
                    // Show success message
                    admissionForm.classList.add('hidden');
                    formSuccess.classList.add('active');
                    formError.classList.remove('active');
                } else {
                    throw new Error(result.message || 'Submission failed');
                }
            } catch (error) {
                console.error('Form submission error:', error);
                // Show error message
                admissionForm.classList.add('hidden');
                formError.classList.add('active');
                formSuccess.classList.remove('active');
            } finally {
                // Reset button state
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        });
    }

    // ============================================
    // FORM VALIDATION
    // ============================================
    function validateForm() {
        let isValid = true;
        const requiredFields = admissionForm.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            // Remove existing error styles
            field.style.borderColor = '';

            if (!field.value.trim()) {
                field.style.borderColor = '#f56565';
                isValid = false;
            } else {
                // Additional validation for specific fields
                if (field.type === 'email' && !isValidEmail(field.value)) {
                    field.style.borderColor = '#f56565';
                    isValid = false;
                }
                if (field.type === 'tel' && !isValidPhone(field.value)) {
                    field.style.borderColor = '#f56565';
                    isValid = false;
                }
            }
        });

        return isValid;
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }

    // Real-time validation
    const formInputs = admissionForm ? admissionForm.querySelectorAll('input, select, textarea') : [];
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.style.borderColor = '#f56565';
            } else {
                this.style.borderColor = '';
            }
        });

        input.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(245, 101, 101)') {
                this.style.borderColor = '';
            }
        });
    });

    // ============================================
    // RESET FORM
    // ============================================
    window.resetForm = function() {
        if (admissionForm) {
            admissionForm.reset();
            admissionForm.classList.remove('hidden');
            formSuccess.classList.remove('active');
            formError.classList.remove('active');

            // Clear any error styles
            formInputs.forEach(input => {
                input.style.borderColor = '';
            });
        }
    };

    // ============================================
    // PROCESS STEP ANIMATION ON SCROLL
    // ============================================
    const processSteps = document.querySelectorAll('.process-step');

    const processObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 200);
            }
        });
    }, { threshold: 0.2 });

    processSteps.forEach(step => processObserver.observe(step));

    // ============================================
    // DOCUMENT CARDS ANIMATION
    // ============================================
    const documentCards = document.querySelectorAll('.document-card');

    documentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // ============================================
    // WHY JOIN CARDS 3D TILT EFFECT
    // ============================================
    const whyJoinCards = document.querySelectorAll('.why-join-card');

    whyJoinCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ============================================
    // CAMPUS GALLERY LIGHTBOX
    // ============================================
    const galleryItems = document.querySelectorAll('.campus-gallery .gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('h4')?.textContent || '';
            const category = this.querySelector('.gallery-tag')?.textContent || '';

            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox active';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <img src="${img.src}" alt="${img.alt}">
                    <div class="lightbox-caption">
                        <span style="color: var(--gold); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 2px;">${category}</span>
                        <h4 style="font-family: var(--font-display); font-size: 1.5rem; color: var(--white); margin-top: 0.5rem;">${title}</h4>
                    </div>
                </div>
                <button class="lightbox-close" aria-label="Close lightbox">
                    <i class="fas fa-times"></i>
                </button>
            `;

            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';

            // Close lightbox
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox || e.target.closest('.lightbox-close')) {
                    lightbox.remove();
                    document.body.style.overflow = '';
                }
            });

            // Keyboard navigation
            document.addEventListener('keydown', function closeLightbox(e) {
                if (e.key === 'Escape') {
                    lightbox.remove();
                    document.body.style.overflow = '';
                    document.removeEventListener('keydown', closeLightbox);
                }
            });
        });
    });

    // ============================================
    // COURSE CARD INTERACTION
    // ============================================
    const courseCards = document.querySelectorAll('.course-card');

    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const careerTags = this.querySelectorAll('.career-tags span');
            careerTags.forEach((tag, index) => {
                setTimeout(() => {
                    tag.style.transform = 'scale(1.05)';
                }, index * 50);
            });
        });

        card.addEventListener('mouseleave', function() {
            const careerTags = this.querySelectorAll('.career-tags span');
            careerTags.forEach(tag => {
                tag.style.transform = 'scale(1)';
            });
        });
    });

    // ============================================
    // PROCESS STEP COUNTER ANIMATION
    // ============================================
    const processNumbers = document.querySelectorAll('.process-number');
    let numbersAnimated = false;

    const numberObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !numbersAnimated) {
                numbersAnimated = true;
                processNumbers.forEach((num, index) => {
                    setTimeout(() => {
                        num.style.animation = 'pulse-gold 0.5s ease';
                    }, index * 200);
                });
            }
        });
    }, { threshold: 0.3 });

    if (processNumbers.length > 0) {
        const processSection = processNumbers[0].closest('.process-section');
        if (processSection) {
            numberObserver.observe(processSection);
        }
    }

    // ============================================
    // AUTO-CLOSE FORM MESSAGES
    // ============================================
    function autoCloseMessages() {
        const messages = document.querySelectorAll('.form-message.active');
        messages.forEach(msg => {
            setTimeout(() => {
                msg.classList.remove('active');
                if (admissionForm && admissionForm.classList.contains('hidden')) {
                    resetForm();
                }
            }, 10000); // Auto-reset after 10 seconds
        });
    }

    // ============================================
    // SMOOTH SCROLL FOR COURSE APPLY BUTTONS
    // ============================================
    const courseApplyBtns = document.querySelectorAll('.course-actions .btn-gold');

    courseApplyBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navHeight = document.getElementById('navbar').offsetHeight;
                    const targetPosition = target.offsetTop - navHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ============================================
    // CONSOLE GREETING
    // ============================================
    console.log('%c🏨 SR College - Admissions Page', 'color: #c9a96e; font-size: 20px; font-weight: bold;');
    console.log('%cBegin Your Hospitality Journey Today', 'color: #1e3a5f; font-size: 14px;');

}); // End DOMContentLoaded