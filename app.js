/**
 * ADIRA & ASSOCIATES - PREMIUM LEGAL PORTAL
 * Interactive Application Scripts (ES6 Vanilla JS)
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. PREMIUM LOADER SCREEN
    // ==========================================================================
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 600); // matches transition time
            }, 800); // subtle delay for professional presence
        });
        
        // Fallback if window load takes too long
        setTimeout(() => {
            if (loader.style.display !== 'none') {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 600);
            }
        }, 3000);
    }

    // ==========================================================================
    // 2. STICKY NAVBAR ON SCROLL
    // ==========================================================================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // 3. MOBILE HAMBURGER MENU DRAWER
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu drawer when any navigation link is clicked
        links.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ==========================================================================
    // 4. SCROLL REVEAL TRIGGERS (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-fade, .reveal-fade-up, .reveal-left, .reveal-right');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Stop observing once transition has run once
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px' // fires slightly before appearing in viewport
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('revealed'));
    }

    // ==========================================================================
    // 5. ACTIVE NAVIGATION SYNCING WITH SECTIONS
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');
    
    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    links.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}` || (link.getAttribute('href') === '#' && id === 'home')) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            threshold: 0.5, // item is 50% in viewport
            rootMargin: '-80px 0px -20% 0px'
        });

        sections.forEach(section => sectionObserver.observe(section));
    }

    // ==========================================================================
    // 6. NUMERICAL COUNTER ANIMATIONS (SUCCESS METRICS & ABOUT)
    // ==========================================================================
    const counters = document.querySelectorAll('.counter, .badge-num, .about-feat-num');
    
    const startCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const duration = 2000; // 2 seconds
        let startTime = null;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const value = Math.floor(progress * target);
            
            // Format percentage or suffix where applicable
            if (el.classList.contains('about-feat-num') && el.getAttribute('data-target') === '98') {
                el.textContent = value + '%';
            } else if (el.classList.contains('about-feat-num') && el.getAttribute('data-target') === '100') {
                el.textContent = value + '%';
            } else {
                el.textContent = value;
            }

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                el.textContent = target; // force absolute exact value on end
                if (el.classList.contains('about-feat-num')) {
                    el.textContent += '%';
                }
            }
        };

        requestAnimationFrame(animate);
    };

    if ('IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        counters.forEach(counter => counterObserver.observe(counter));
    } else {
        counters.forEach(counter => {
            const target = counter.getAttribute('data-target');
            counter.textContent = target + (counter.classList.contains('about-feat-num') ? '%' : '');
        });
    }

    // ==========================================================================
    // 7. TESTIMONIAL CAROUSEL SLIDER (PREMIUM ROTATION SYSTEM)
    // ==========================================================================
    const carouselWrapper = document.getElementById('carousel-wrapper');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const indicatorsContainer = document.getElementById('carousel-indicators');
    
    if (carouselWrapper && slides.length > 0) {
        let currentIndex = 0;
        let autoplayTimer = null;

        // Initialize indicator dots
        slides.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.classList.add('indicator-dot');
            if (idx === 0) dot.classList.add('active');
            dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetAutoplay();
            });
            indicatorsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.indicator-dot');

        const updateCarousel = () => {
            carouselWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
            });
        };

        const goToSlide = (index) => {
            currentIndex = index;
            updateCarousel();
        };

        const nextSlide = () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        };

        const prevSlide = () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel();
        };

        // Event listeners
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoplay();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoplay();
        });

        // Swipe support for mobile devices
        let startX = 0;
        let endX = 0;
        
        carouselWrapper.addEventListener('touchstart', (e) => {
            startX = e.changedTouches[0].screenX;
        }, { passive: true });

        carouselWrapper.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        const handleSwipe = () => {
            const threshold = 50; // swipe minimum distance
            if (startX - endX > threshold) {
                nextSlide();
                resetAutoplay();
            } else if (endX - startX > threshold) {
                prevSlide();
                resetAutoplay();
            }
        };

        // Autoplay loop
        const startAutoplay = () => {
            autoplayTimer = setInterval(nextSlide, 5000);
        };

        const resetAutoplay = () => {
            clearInterval(autoplayTimer);
            startAutoplay();
        };

        startAutoplay();
    }

    // ==========================================================================
    // 8. FAQ ACCORDION TRANSITIONS (DYNAMIC HEIGHT COLLAPSE)
    // ==========================================================================
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const body = item.querySelector('.accordion-body');
            const isActive = item.classList.contains('active');

            // Close other accordion items
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.accordion-body').style.height = '0';
                }
            });

            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                body.style.height = '0';
            } else {
                item.classList.add('active');
                body.style.height = body.scrollHeight + 'px';
            }
        });
    });

    // Adjust accordion body height on window resize to ensure content doesn't truncate
    window.addEventListener('resize', () => {
        document.querySelectorAll('.accordion-item.active').forEach(activeItem => {
            const body = activeItem.querySelector('.accordion-body');
            body.style.height = body.querySelector('.accordion-content').scrollHeight + 'px';
        });
    });

    // ==========================================================================
    // 9. INTERACTIVE CONTACT FORM & CLIENT-SIDE VALIDATION
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const successOverlay = document.getElementById('form-success');
    const successClose = document.getElementById('btn-success-close');
    const scheduleBtn = document.getElementById('btn-submit-consult');

    const inputs = {
        name: { el: document.getElementById('form-name'), err: document.getElementById('name-error') },
        email: { el: document.getElementById('form-email'), err: document.getElementById('email-error') },
        phone: { el: document.getElementById('form-phone'), err: document.getElementById('phone-error') },
        message: { el: document.getElementById('form-message'), err: document.getElementById('message-error') }
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/; // standard Indian mobile number pattern

    const validateField = (field, type) => {
        const value = field.el.value.trim();
        let isValid = true;

        if (value === '') {
            isValid = false;
            field.err.textContent = 'This field is required';
        } else if (type === 'email' && !emailRegex.test(value)) {
            isValid = false;
            field.err.textContent = 'Please enter a valid corporate email';
        } else if (type === 'phone' && !phoneRegex.test(value)) {
            isValid = false;
            field.err.textContent = 'Please enter a valid 10-digit phone number';
        }

        if (!isValid) {
            field.el.parentElement.classList.add('error');
        } else {
            field.el.parentElement.classList.remove('error');
        }

        return isValid;
    };

    // Real-time keystroke input validation
    Object.keys(inputs).forEach(key => {
        const field = inputs[key];
        let type = 'text';
        if (key === 'email') type = 'email';
        if (key === 'phone') type = 'phone';

        field.el.addEventListener('input', () => {
            validateField(field, type);
        });
        
        field.el.addEventListener('blur', () => {
            validateField(field, type);
        });
    });

    const validateForm = () => {
        const isNameValid = validateField(inputs.name, 'text');
        const isEmailValid = validateField(inputs.email, 'email');
        const isPhoneValid = validateField(inputs.phone, 'phone');
        const isMsgValid = validateField(inputs.message, 'text');

        return isNameValid && isEmailValid && isPhoneValid && isMsgValid;
    };

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateForm()) {
                // Simulate lead database injection
                const leadData = {
                    name: inputs.name.el.value,
                    email: inputs.email.el.value,
                    phone: inputs.phone.el.value,
                    message: inputs.message.el.value,
                    type: 'Inquiry'
                };
                console.log('Lead Registered (Inquiry):', leadData);
                
                showSuccessMessage();
            }
        });
        
        if (scheduleBtn) {
            scheduleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                
                if (validateForm()) {
                    // Simulate lead database injection for Consultation Scheduling
                    const leadData = {
                        name: inputs.name.el.value,
                        email: inputs.email.el.value,
                        phone: inputs.phone.el.value,
                        message: inputs.message.el.value,
                        type: 'Consultation Schedule Request'
                    };
                    console.log('Lead Registered (Consultation):', leadData);
                    
                    showSuccessMessage();
                }
            });
        }
    }

    const showSuccessMessage = () => {
        successOverlay.classList.add('active');
        contactForm.reset();
        // Remove error markings in case there are residues
        Object.keys(inputs).forEach(key => {
            inputs[key].el.parentElement.classList.remove('error');
        });
    };

    if (successClose) {
        successClose.addEventListener('click', () => {
            successOverlay.classList.remove('active');
        });
    }

    // ==========================================================================
    // 10. BACK TO TOP SCROLL SYSTEM
    // ==========================================================================
    const backToTopBtn = document.getElementById('back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 600) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

});
