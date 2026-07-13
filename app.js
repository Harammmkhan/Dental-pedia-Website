/* ==========================================================================
   Dental Pedia - Refactored Premium Application Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initialize systems
    initPreloader();
    initStickyHeader();
    initMobileMenu();
    initMagneticButtons();
    initRippleEffects();
    initTextSplitting();
    initScrollAnimations();
    initStatsCounters();
    initTiltCards();
    initBeforeAfterSlider();
    initFormValidation();
    initActiveNavLinkTracker();
});

/* ==========================================================================
   Preloader System & Entrance Timeline
   ========================================================================== */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    const countEl = document.getElementById('preloaderCount');
    const barFillEl = document.getElementById('preloaderBarFill');
    
    if (!preloader) return;

    let progress = 0;
    const duration = 1600; // 1.6 seconds for premium swift feel
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);

    // Fade in preloader brand text initially
    gsap.set('.preloader-logo-svg', { opacity: 1 });

    const timer = setInterval(() => {
        progress += step;
        if (progress >= 100) {
            progress = 100;
            clearInterval(timer);
            startEntranceAnimation();
        }
        
        const roundedProgress = Math.floor(progress);
        countEl.textContent = roundedProgress.toString().padStart(2, '0');
        barFillEl.style.width = `${roundedProgress}%`;
    }, intervalTime);

    function startEntranceAnimation() {
        const tl = gsap.timeline({
            onComplete: () => {
                preloader.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });

        // 1. Move accent curtain up from bottom
        tl.to('.preloader-bg-accent', {
            y: '-100%',
            duration: 0.6,
            ease: 'power4.inOut'
        })
        // 2. Scale and fade out preloader content
        .to('.preloader-content', {
            opacity: 0,
            scale: 0.9,
            duration: 0.3,
            ease: 'power2.out'
        }, '-=0.4')
        // 3. Slide up the entire preloader screen
        .to(preloader, {
            y: '-100%',
            duration: 0.8,
            ease: 'power4.inOut'
        }, '-=0.3')
        // 4. Fire Hero Section animations
        .add(runHeroEntrance(), '-=0.5');
    }
}

function runHeroEntrance() {
    const tl = gsap.timeline();

    // Reset initial states for smooth entrance animation
    gsap.set('.hero-badge, .hero-headline, .hero-description, .hero-actions, .scroll-indicator', { opacity: 0, y: 30 });
    gsap.set('.hero-bg-overlay', { opacity: 0 });

    tl.to('.hero-bg-overlay', {
        opacity: 1,
        duration: 1.0,
        ease: 'power2.out'
    })
    .to('.hero-badge', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out'
    }, '-=0.6')
    .to('.hero-headline', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out'
    }, '-=0.4')
    .to('.hero-description', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out'
    }, '-=0.4')
    .to('.hero-actions', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out'
    }, '-=0.4')
    .to('.scroll-indicator', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.2');

    return tl;
}



/* ==========================================================================
   Sticky Header (Transparent to Solid Transition)
   ========================================================================== */
function initStickyHeader() {
    const header = document.getElementById('navbar');
    if (!header) return;

    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        // Scrolled styling trigger
        if (currentScrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Hide header on scroll down, show on scroll up
        if (currentScrollY > lastScrollY && currentScrollY > 150) {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }

        lastScrollY = currentScrollY;
    }, { passive: true });
}

/* ==========================================================================
   Mobile Nav Close Handler (Bootstrap Collapse)
   ========================================================================== */
function initMobileMenu() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link, .nav-btn-cta');
    const menuCollapse = document.getElementById('navMenu');
    
    if (!menuCollapse) return;

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Close menu drawer when item clicked (standard responsive requirement)
            const bsCollapse = bootstrap.Collapse.getInstance(menuCollapse);
            if (bsCollapse) {
                bsCollapse.hide();
            }
        });
    });
}

/* ==========================================================================
   Magnetic Hover Effects
   ========================================================================== */
function initMagneticButtons() {
    if (window.innerWidth <= 1024) return;

    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const moveX = e.clientX - centerX;
            const moveY = e.clientY - centerY;

            gsap.to(btn, {
                x: moveX * 0.35,
                y: moveY * 0.35,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: 'elastic.out(1.2, 0.4)'
            });
        });
    });
}

/* ==========================================================================
   Ripple Click Action Effects
   ========================================================================== */
function initRippleEffects() {
    document.querySelectorAll('.btn-primary, #submitFormBtn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple-layer');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 800);
        });
    });
}

/* ==========================================================================
   Headline Text Splitting Helper
   ========================================================================== */
function initTextSplitting() {
    const splitElements = document.querySelectorAll('.split-chars');
    splitElements.forEach(el => {
        const text = el.innerText.trim();
        el.innerHTML = '';
        
        const words = text.split(' ');
        words.forEach((word, wordIndex) => {
            const wordSpan = document.createElement('span');
            wordSpan.style.display = 'inline-block';
            wordSpan.style.whiteSpace = 'nowrap';
            
            const chars = word.split('');
            chars.forEach(char => {
                const charSpan = document.createElement('span');
                charSpan.classList.add('char');
                charSpan.innerText = char;
                gsap.set(charSpan, { opacity: 0, y: 30 });
                wordSpan.appendChild(charSpan);
            });

            el.appendChild(wordSpan);

            if (wordIndex < words.length - 1) {
                el.appendChild(document.createTextNode(' '));
            }
        });
    });
}

/* ==========================================================================
   ScrollTrigger Scroll Entrance Animations
   ========================================================================== */
function initScrollAnimations() {
    // 1. General fade-ups for subtitles/headers
    document.querySelectorAll('.reveal-fade-up').forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 35,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // 2. Sliding clipping-reveals for About image stack
    const aboutImgWrapper = document.querySelector('.about-main-img-wrapper');
    if (aboutImgWrapper) {
        gsap.fromTo(aboutImgWrapper, 
            { clipPath: 'polygon(0 0, 0 0, 0 100%, 0% 100%)', scale: 1.1 },
            {
                scrollTrigger: {
                    trigger: aboutImgWrapper,
                    start: 'top 82%',
                    toggleActions: 'play none none none'
                },
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
                scale: 1.0,
                duration: 1.0,
                ease: 'power4.inOut'
            }
        );
    }

    const aboutFloat = document.querySelector('.about-floating-img-wrapper');
    if (aboutFloat) {
        gsap.from(aboutFloat, {
            scrollTrigger: {
                trigger: aboutFloat,
                start: 'top 92%'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power3.out'
        });
    }

    // 3. Staggered card lift reveals
    ScrollTrigger.batch('.reveal-card', {
        start: 'top 88%',
        onEnter: (batch) => {
            gsap.from(batch, {
                opacity: 0,
                y: 40,
                scale: 0.96,
                stagger: 0.12,
                duration: 0.7,
                ease: 'power3.out'
            });
        }
    });

    // 4. Scale up maps/slider boxes
    document.querySelectorAll('.reveal-scale-up').forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 88%'
            },
            opacity: 0,
            scale: 0.94,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // 5. Back to Top Button visibility
    const btt = document.getElementById('backToTop');
    if (btt) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                btt.classList.add('show');
            } else {
                btt.classList.remove('show');
            }
        }, { passive: true });

        btt.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 6. Image parallax scroll trigger
    document.querySelectorAll('.parallax-img').forEach(img => {
        gsap.to(img, {
            scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            },
            y: -30,
            ease: 'none'
        });
    });

    // 7. Scroll Progress Indicator calculation
    const progressEl = document.getElementById('scrollProgress');
    if (progressEl) {
        window.addEventListener('scroll', () => {
            const h = document.documentElement;
            const b = document.body;
            const st = 'scrollTop';
            const sh = 'scrollHeight';
            const percent = (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight) * 100;
            progressEl.style.width = `${percent}%`;
        }, { passive: true });
    }
}

/* ==========================================================================
   Statistics Counters Trigger
   ========================================================================== */
function initStatsCounters() {
    document.querySelectorAll('.stat-number').forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'), 10);
        
        ScrollTrigger.create({
            trigger: stat,
            start: 'top 92%',
            onEnter: () => {
                const countObj = { value: 0 };
                gsap.to(countObj, {
                    value: target,
                    duration: 1.6,
                    ease: 'power3.out',
                    onUpdate: () => {
                        stat.textContent = Math.floor(countObj.value).toString();
                    }
                });
            }
        });
    });
}

/* ==========================================================================
   3D Tilt Card Hover Effect
   ========================================================================== */
function initTiltCards() {
    if (window.innerWidth <= 1024) return;

    document.querySelectorAll('[data-tilt]').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateY = ((x / rect.width) - 0.5) * 12;
            const rotateX = (((y / rect.height) - 0.5) * -12);

            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                transformPerspective: 800,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.5,
                ease: 'power3.out'
            });
        });
    });
}

/* ==========================================================================
   Before / After Interactive Slider (Drag / Touch handle logic)
   ========================================================================== */
function initBeforeAfterSlider() {
    const container = document.getElementById('beforeAfterSlider');
    const handle = document.getElementById('sliderHandle');
    const afterImageWrapper = document.getElementById('afterImageContainer');
    const afterImage = document.getElementById('afterImage');

    if (!container || !handle || !afterImageWrapper || !afterImage) return;

    let active = false;

    function updateSlider(xPos) {
        const rect = container.getBoundingClientRect();
        let position = ((xPos - rect.left) / rect.width) * 100;
        
        if (position < 0) position = 0;
        if (position > 100) position = 100;

        handle.style.left = `${position}%`;
        afterImageWrapper.style.width = `${position}%`;
    }

    function onStart(e) {
        active = true;
        container.classList.add('dragging');
    }

    function onEnd() {
        active = false;
        container.classList.remove('dragging');
    }

    function onMove(e) {
        if (!active) return;
        
        let clientX;
        if (e.type === 'touchmove') {
            clientX = e.touches[0].clientX;
        } else {
            clientX = e.clientX;
        }
        
        updateSlider(clientX);
    }

    handle.addEventListener('mousedown', onStart);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('mousemove', onMove);

    handle.addEventListener('touchstart', onStart);
    window.addEventListener('touchend', onEnd);
    window.addEventListener('touchmove', onMove);

    // Dynamic width updates on resize
    const adjustImageWidth = () => {
        const rect = container.getBoundingClientRect();
        afterImage.style.width = `${rect.width}px`;
    };

    window.addEventListener('resize', adjustImageWidth);
    adjustImageWidth();
}

/* ==========================================================================
   Form Validations & Success Handlers
   ========================================================================== */
function initFormValidation() {
    // 1. Appointment Form
    const bookingForm = document.getElementById('bookingForm');
    const successAlert = document.getElementById('formSuccess');

    if (bookingForm && successAlert) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const requiredFields = bookingForm.querySelectorAll('.form-control[required], .form-select[required]');
            
            requiredFields.forEach(field => {
                const group = field.parentElement;
                
                if (field.value.trim() === '') {
                    group.classList.add('invalid');
                    isValid = false;
                } else {
                    group.classList.remove('invalid');
                }

                // Email validation helper
                if (field.type === 'email' && field.value !== '') {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(field.value)) {
                        group.classList.add('invalid');
                        isValid = false;
                    }
                }
            });

            if (isValid) {
                // Clear validation errors first
                requiredFields.forEach(f => f.parentElement.classList.remove('invalid'));

                // Reset the form
                bookingForm.reset();

                // Show success notification with GSAP
                successAlert.classList.remove('d-none');
                successAlert.classList.add('d-flex');
                
                // Animate success alert with GSAP
                gsap.fromTo(successAlert, 
                    { opacity: 0, y: 15, scale: 0.95 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'power3.out' }
                );

                // Auto-fade out after 5 seconds
                setTimeout(() => {
                    gsap.to(successAlert, {
                        opacity: 0,
                        y: -10,
                        duration: 0.4,
                        ease: 'power3.in',
                        onComplete: () => {
                            successAlert.classList.remove('d-flex');
                            successAlert.classList.add('d-none');
                        }
                    });
                }, 5000);
            }
        });

        // Realtime validation clear
        bookingForm.querySelectorAll('.form-control, .form-select').forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim() !== '') {
                    input.parentElement.classList.remove('invalid');
                }
            });
            input.addEventListener('change', () => {
                if (input.value !== '') {
                    input.parentElement.classList.remove('invalid');
                }
            });
        });
    }

    // 2. Newsletter Form
    const newsletter = document.getElementById('newsletterForm');
    const newsSuccess = document.getElementById('newsletterSuccess');

    if (newsletter && newsSuccess) {
        newsletter.addEventListener('submit', (e) => {
            e.preventDefault();
            newsSuccess.classList.remove('d-none');
            
            setTimeout(() => {
                newsletter.reset();
                newsSuccess.classList.add('d-none');
            }, 3000);
        });
    }
}

/* ==========================================================================
   Active Navigation Link Tracker on Scroll
   ========================================================================== */
function initActiveNavLinkTracker() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    if (sections.length === 0 || navLinks.length === 0) return;

    window.addEventListener('scroll', () => {
        let currentSection = '';
        const scrollPosition = window.scrollY + 200; // Offset for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        // Fallback for top of page
        if (window.scrollY < 100) {
            currentSection = 'hero';
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if ((href === '#' || href === '#hero') && (currentSection === 'hero' || currentSection === '')) {
                link.classList.add('active');
            } else if (href === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
}
