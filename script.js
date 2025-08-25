document.addEventListener('DOMContentLoaded', function() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero animations
    gsap.timeline()
        .from('.hero-logo', { 
            opacity: 0, 
            y: 30, 
            duration: 1.2, 
            ease: 'power3.out' 
        })
        .from('.hero-subtext', { 
            opacity: 0, 
            y: 20, 
            duration: 1, 
            ease: 'power2.out' 
        }, '-=0.8')
        .fromTo('.integrated-input', { 
            opacity: 0, 
            y: 30, 
            scale: 0.95
        }, {
            opacity: 1, 
            y: 0, 
            scale: 1,
            duration: 0.8, 
            ease: 'power3.out' 
        }, '-=0.9')
        .from('.form-note', { 
            opacity: 0, 
            y: 15, 
            duration: 0.8, 
            ease: 'power2.out' 
        }, '-=0.4')
        .from('.scroll-indicator', { 
            opacity: 0, 
            y: 10, 
            duration: 0.8, 
            ease: 'power2.out' 
        }, '-=0.4');
    
    // About section slides up over hero with parallax
    gsap.fromTo('.about-section', 
        {
            y: 100,
        },
        {
            scrollTrigger: {
                trigger: '.hero-section',
                start: 'center center',
                end: 'bottom top',
                scrub: 1,
                pin: false
            },
            y: 0,
            ease: 'none'
        }
    );
    
    // About content animation with staggered text
    gsap.from('.scroll-label', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 70%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        x: -30,
        duration: 1,
        ease: 'power3.out'
    });
    
    gsap.from('.about-content h3', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 60%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: 'power3.out'
    });
    
    gsap.from('.about-content .solution', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 55%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 20,
        duration: 1.2,
        delay: 0.2,
        ease: 'power3.out'
    });
    
    // Animate squiggle highlight
    gsap.from('.squiggle-highlight', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 50%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        scale: 0.8,
        x: 30,
        duration: 0.8,
        delay: 0.5,
        ease: 'back.out(1.7)'
    });
    
    // Animate highlight circle drawing
    gsap.from('.highlight-circle path', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 50%',
            toggleActions: 'play none none none'
        },
        strokeDasharray: 300,
        strokeDashoffset: 300,
        duration: 1.5,
        delay: 0.8,
        ease: 'power2.out',
        stagger: 0.2
    });
    
    
    // Simple fade in for images on first view
    gsap.fromTo('.materials-img-1, .materials-img-2, .materials-img-3', 
        {
            opacity: 0,
            y: 20
        },
        {
            scrollTrigger: {
                trigger: '.features-section',
                start: 'top 80%',
                once: true
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out'
        }
    );
    
    // Scroll images up and out as user scrolls through features - timed with text transitions
    gsap.to('.materials-img-1', {
        scrollTrigger: {
            trigger: '.features-section',
            start: 'top top',
            end: '33% top',
            scrub: true
        },
        y: -400,
        ease: 'none'
    });
    
    gsap.to('.materials-img-2', {
        scrollTrigger: {
            trigger: '.features-section',
            start: 'top top',
            end: '33% top',
            scrub: true
        },
        y: -350,
        ease: 'none'
    });
    
    gsap.to('.materials-img-3', {
        scrollTrigger: {
            trigger: '.features-section',
            start: 'top top',
            end: '33% top',
            scrub: true
        },
        y: -450,
        ease: 'none'
    });
    
    
    // Features scroll-triggered switching with letter animations
    const featureSlides = gsap.utils.toArray('.feature-slide');
    const featureImages = document.querySelector('.feature-images');
    
    // Split text into characters for animation
    function splitText(element) {
        const text = element.textContent;
        element.innerHTML = '';
        return text.split('').map(char => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.display = 'inline-block';
            element.appendChild(span);
            return span;
        });
    }
    
    // Prepare all labels, titles and descriptions for animation
    const featureLabels = document.querySelectorAll('.feature-label');
    const featureTitles = document.querySelectorAll('.feature-title');
    const featureDescriptions = document.querySelectorAll('.feature-description');
    
    featureTitles.forEach(title => {
        const chars = splitText(title);
        gsap.set(chars, { opacity: 0, y: 20 });
    });
    
    featureDescriptions.forEach(desc => {
        const words = desc.innerHTML.split(' ').map(word => 
            `<span style="display: inline-block; opacity: 0; transform: translateY(20px)">${word}</span>`
        ).join(' ');
        desc.innerHTML = words;
    });
    
    let currentIndex = -1; // Start with no feature active, will initialize on scroll
    
    // Initialize first feature images to be visible
    gsap.set(featureImages, { opacity: 1 });
    
    // Initialize first feature text to be visible
    const firstFeature = featureSlides[0];
    firstFeature.classList.add('active');
    const firstLabel = firstFeature.querySelector('.feature-label');
    const firstTitle = firstFeature.querySelector('.feature-title').querySelectorAll('span');
    const firstDesc = firstFeature.querySelector('.feature-description').querySelectorAll('span');
    
    // Set initial state for first feature text
    gsap.set(firstLabel, { opacity: 0.5, y: 0 });
    gsap.set(firstTitle, { opacity: 1, y: 0 });
    gsap.set(firstDesc, { opacity: 1, y: 0 });
    
    // Create main timeline for features
    ScrollTrigger.create({
        trigger: '.features-section',
        start: 'top top',
        end: 'bottom bottom',
        pin: '.features-wrapper',
        pinSpacing: false,
        scrub: 1,
        onEnter: () => {
            // Ensure first feature is active when entering section
            if (currentIndex === -1) {
                currentIndex = 0;
            }
        },
        onUpdate: (self) => {
            const progress = self.progress;
            let newIndex = 0;
            
            if (progress < 0.33) {
                newIndex = 0;
            } else if (progress < 0.66) {
                newIndex = 1;
            } else {
                newIndex = 2;
            }
            
            if (newIndex !== currentIndex && currentIndex !== -1) {
                // Images just scroll up naturally - no opacity or scale changes
                
                // Animate out current slide
                if (currentIndex >= 0) {
                    const currentSlide = featureSlides[currentIndex];
                    const currentLabel = currentSlide.querySelector('.feature-label');
                    const currentTitle = currentSlide.querySelector('.feature-title').querySelectorAll('span');
                    const currentDesc = currentSlide.querySelector('.feature-description').querySelectorAll('span');
                    
                    gsap.to(currentLabel, {
                        opacity: 0,
                        y: -10,
                        duration: 0.2,
                        ease: 'power2.in'
                    });
                    
                    gsap.to(currentTitle, {
                        opacity: 0,
                        y: -20,
                        duration: 0.3,
                        stagger: 0.01,
                        ease: 'power2.in'
                    });
                    
                    gsap.to(currentDesc, {
                        opacity: 0,
                        y: -10,
                        duration: 0.3,
                        stagger: 0.005,
                        ease: 'power2.in'
                    });
                    
                    setTimeout(() => {
                        currentSlide.classList.remove('active');
                    }, 300);
                }
                
                // Animate in new slide
                setTimeout(() => {
                    const newSlide = featureSlides[newIndex];
                    newSlide.classList.add('active');
                    
                    const newLabel = newSlide.querySelector('.feature-label');
                    const newTitle = newSlide.querySelector('.feature-title').querySelectorAll('span');
                    const newDesc = newSlide.querySelector('.feature-description').querySelectorAll('span');
                    
                    gsap.fromTo(newLabel,
                        { opacity: 0, y: 10 },
                        { opacity: 0.5, y: 0, duration: 0.3, ease: 'power2.out' }
                    );
                    
                    gsap.fromTo(newTitle,
                        { opacity: 0, y: 20 },
                        { 
                            opacity: 1, 
                            y: 0, 
                            duration: 0.4,
                            stagger: 0.02,
                            ease: 'power2.out',
                            delay: 0.1
                        }
                    );
                    
                    gsap.fromTo(newDesc,
                        { opacity: 0, y: 20 },
                        { 
                            opacity: 1, 
                            y: 0, 
                            duration: 0.4,
                            stagger: 0.008,
                            ease: 'power2.out',
                            delay: 0.3
                        }
                    );
                }, currentIndex >= 0 ? 350 : 0);
                
                currentIndex = newIndex;
            }
        }
    });
    
    // Pin hero section while about slides over
    ScrollTrigger.create({
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        pin: true,
        pinSpacing: false
    });
    
    // Subtle parallax for hero content
    gsap.to('.hero-main', {
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: -30,
        scale: 0.95,
        opacity: 0.8
    });
    
    const form = document.getElementById('waitlistForm');
    const emailInput = document.getElementById('email');
    const submitBtn = document.getElementById('submitBtn');
    const message = document.getElementById('message');
    const integratedInput = document.querySelector('.integrated-input');
    
    // Enhanced input interactions with GSAP
    emailInput.addEventListener('focus', function() {
        gsap.to(integratedInput, {
            scale: 1.02,
            duration: 0.3,
            ease: 'power2.out'
        });
        
        gsap.to('.btn-arrow', {
            rotation: 45,
            scale: 1.1,
            duration: 0.3,
            ease: 'back.out(1.7)'
        });
    });
    
    emailInput.addEventListener('blur', function() {
        gsap.to(integratedInput, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
        
        gsap.to('.btn-arrow', {
            rotation: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    // Button pulse animation on hover
    submitBtn.addEventListener('mouseenter', function() {
        gsap.to(submitBtn, {
            boxShadow: '0 8px 30px rgba(139, 115, 85, 0.5)',
            duration: 0.3
        });
    });
    
    submitBtn.addEventListener('mouseleave', function() {
        gsap.to(submitBtn, {
            boxShadow: '0 4px 15px rgba(139, 115, 85, 0.3)',
            duration: 0.3
        });
    });
    
    // Smooth scroll for scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            document.querySelector('.about-section').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
        scrollIndicator.style.cursor = 'pointer';
    }

    function showMessage(text, type) {
        message.textContent = text;
        message.className = `message ${type}`;
        message.style.display = 'block';
    }

    function hideMessage() {
        message.style.display = 'none';
    }

    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        hideMessage();

        const email = emailInput.value.trim();
        
        if (!email) {
            showMessage('Please enter your email address', 'error');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Joining...';

        try {
            // Use absolute URL in production, relative in development
            const apiUrl = window.location.hostname === 'localhost' 
                ? '/api/waitlist' 
                : `${window.location.origin}/api/waitlist`;
                
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'same-origin',
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (data.success) {
                // Success animation
                gsap.timeline()
                    .to(integratedInput, {
                        scale: 1.05,
                        duration: 0.2,
                        ease: 'power2.out'
                    })
                    .to(integratedInput, {
                        scale: 1,
                        duration: 0.3,
                        ease: 'elastic.out(1, 0.5)'
                    })
                    .to('.btn-arrow', {
                        rotation: 360,
                        scale: 1.2,
                        duration: 0.6,
                        ease: 'back.out(1.7)'
                    }, 0);
                
                showMessage(data.message, 'success');
                emailInput.value = '';
                
                // Reset arrow after animation
                setTimeout(() => {
                    gsap.set('.btn-arrow', { rotation: 0, scale: 1 });
                }, 1000);
            } else {
                // Error shake animation
                gsap.to(integratedInput, {
                    x: [-10, 10, -8, 8, -6, 6, -4, 4, 0],
                    duration: 0.6,
                    ease: 'power2.out'
                });
                
                showMessage(data.message, 'error');
            }
        } catch (error) {
            console.error('Error:', error);
            showMessage('Something went wrong. Please try again.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Join Waitlist';
        }
    });

    emailInput.addEventListener('input', function() {
        if (message.style.display === 'block') {
            hideMessage();
        }
    });

    // KidsWithBox Component - Simple parallax effect
    const kidswithbox = document.querySelector('.kidswithbox');
    const finaleBackground = document.querySelector('.finale-background');
    const finaleKits = document.querySelector('.finale-kits');
    const finaleLabel = document.querySelector('.finale-label');
    const finaleTitle = document.querySelector('.finale-title');

    if (kidswithbox) {
        // Simple entrance animation when we reach the end of features section
        gsap.timeline({
            scrollTrigger: {
                trigger: '.features-section',
                start: 'bottom center',
                toggleActions: 'play none none reverse'
            }
        })
        .to(kidswithbox, {
            zIndex: 1,
            duration: 0,
        })
        .to(finaleBackground, {
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: 'power2.out'
        }, 0)
        .to(finaleLabel, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out'
        }, 0.2)
        .to(finaleTitle, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out'
        }, 0.4)
        .to(finaleKits, {
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: 'power2.out'
        }, 0.6);
    }

    // Footer Email Form Handling
    const footerForm = document.getElementById('footerWaitlistForm');
    const footerEmailInput = document.getElementById('footerEmail');
    const footerSubmitBtn = document.getElementById('footerSubmitBtn');
    const footerMessage = document.getElementById('footerMessage');
    
    function showFooterMessage(text, type) {
        footerMessage.textContent = text;
        footerMessage.className = `footer-message ${type}`;
        footerMessage.style.display = 'block';
    }

    function hideFooterMessage() {
        footerMessage.style.display = 'none';
    }

    if (footerForm) {
        footerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            hideFooterMessage();

            const email = footerEmailInput.value.trim();
            
            if (!email) {
                showFooterMessage('Please enter your email address', 'error');
                return;
            }

            footerSubmitBtn.disabled = true;
            footerSubmitBtn.innerHTML = '<span class="footer-arrow">⏳</span>';

            try {
                const apiUrl = window.location.hostname === 'localhost' 
                    ? '/api/waitlist' 
                    : `${window.location.origin}/api/waitlist`;
                    
                const response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    credentials: 'same-origin',
                    body: JSON.stringify({ email })
                });

                const data = await response.json();

                if (data.success) {
                    // Success animation
                    gsap.to(footerSubmitBtn, {
                        scale: 1.1,
                        duration: 0.2,
                        ease: 'power2.out',
                        yoyo: true,
                        repeat: 1
                    });
                    
                    showFooterMessage(data.message, 'success');
                    footerEmailInput.value = '';
                } else {
                    showFooterMessage(data.message, 'error');
                }
            } catch (error) {
                console.error('Error:', error);
                showFooterMessage('Something went wrong. Please try again.', 'error');
            } finally {
                footerSubmitBtn.disabled = false;
                footerSubmitBtn.innerHTML = '<span class="footer-arrow">→</span>';
            }
        });

        footerEmailInput.addEventListener('input', function() {
            if (footerMessage.style.display === 'block') {
                hideFooterMessage();
            }
        });
    }

    // Footer Scramble Text Effect
    function scrambleText(element, finalText, duration = 2) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let iteration = 0;
        const speed = duration * 1000 / (finalText.length * 3);
        
        const interval = setInterval(() => {
            element.textContent = finalText
                .split('')
                .map((letter, index) => {
                    if (index < iteration) {
                        return finalText[index];
                    }
                    if (letter === ' ') return ' ';
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');
                
            if (iteration >= finalText.length) {
                clearInterval(interval);
                element.textContent = finalText;
            }
            
            iteration += 1/3;
        }, speed);
    }

    // Trigger scramble effects when footer comes into view
    const footerTextElements = document.querySelectorAll('.footer-scramble-text, .footer-subtext');
    
    if (footerTextElements.length > 0) {
        gsap.timeline({
            scrollTrigger: {
                trigger: '.footer',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        })
        .call(() => {
            // Scramble main text first
            const mainText = document.querySelector('.footer-scramble-text');
            if (mainText) {
                scrambleText(mainText, mainText.dataset.text, 1.5);
            }
        })
        .call(() => {
            // Scramble subtexts with delay
            const subtexts = document.querySelectorAll('.footer-subtext');
            subtexts.forEach((subtext, index) => {
                setTimeout(() => {
                    scrambleText(subtext, subtext.dataset.text, 1);
                }, index * 300);
            });
        }, null, 0.5);
    }
});