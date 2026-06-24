// ===== MAIN JAVASCRIPT FOR TECHBYHIT WEBSITE =====

// DOM Ready Function
document.addEventListener('DOMContentLoaded', function() {
    console.log('TechbyHIT Website Loaded');
    
    // Initialize all functions
    initTypewriter();
    initCounterAnimation();
    initMobileMenu();
    initDropdowns();
    initSwiperSlider();
    initScrollAnimations();
    initBackToTop();
    initCurrentYear();
    initNewsletterForm();
    initGSAPAnimations();
});

// ===== TYPEWRITER EFFECT =====
function initTypewriter() {
    const typewriterElement = document.getElementById('typewriter');
    if (!typewriterElement) return;
    
    const texts = [
        "Data-Driven Results",
        "ROI-Focused Strategies",
        "Digital Marketing Excellence",
        "Growth-First Approach"
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;
    
    function type() {
        const currentText = texts[textIndex];
        
        if (!isPaused) {
            if (!isDeleting && charIndex <= currentText.length) {
                typewriterElement.textContent = currentText.substring(0, charIndex);
                charIndex++;
                setTimeout(type, 100);
            } else if (isDeleting && charIndex >= 0) {
                typewriterElement.textContent = currentText.substring(0, charIndex);
                charIndex--;
                setTimeout(type, 50);
            } else if (!isDeleting && charIndex > currentText.length) {
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    isDeleting = true;
                    type();
                }, 2000);
            } else if (isDeleting && charIndex < 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(type, 500);
            }
        } else {
            setTimeout(type, 100);
        }
    }
    
    // Start the typewriter effect after a delay
    setTimeout(type, 1000);
}

// ===== COUNTER ANIMATION =====
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        setTimeout(updateCounter, 16);
                    } else {
                        counter.textContent = target + (counter.getAttribute('data-count-plus') || '');
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ===== MOBILE MENU TOGGLE =====
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!hamburger || !navMenu) return;
    
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
        if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ===== DROPDOWN MENUS =====
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        
        if (toggle) {
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                dropdown.classList.toggle('active');
                
                // Close other dropdowns
                dropdowns.forEach(other => {
                    if (other !== dropdown) {
                        other.classList.remove('active');
                    }
                });
            });
        }
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', (event) => {
        if (!event.target.closest('.dropdown')) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
}
// Hamburger Menu - Simple Working Code
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        // Create overlay
        let overlay = document.createElement('div');
        overlay.className = 'menu-overlay';
        document.body.appendChild(overlay);
        
        hamburger.addEventListener('click', function() {
            // Toggle menu
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Close menu when clicking overlay
        overlay.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
        
        // Close menu when clicking links
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
        
        console.log('Hamburger menu loaded!');
    }
});
// ===== MOBILE DROPDOWN FUNCTIONALITY =====

function initMobileDropdowns() {
    // Mobile dropdown toggle function
    window.toggleMobileDropdown = function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const arrow = e.target.closest('.mobile-arrow');
        if (!arrow) return;
        
        const dropdown = arrow.closest('.dropdown');
        const isActive = dropdown.classList.contains('active');
        
        // Close all other dropdowns
        document.querySelectorAll('.dropdown.active').forEach(item => {
            if (item !== dropdown) {
                item.classList.remove('active');
            }
        });
        
        // Toggle current dropdown
        if (!isActive) {
            dropdown.classList.add('active');
            arrow.classList.add('active');
        } else {
            dropdown.classList.remove('active');
            arrow.classList.remove('active');
        }
    };
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown.active').forEach(item => {
                item.classList.remove('active');
            });
            document.querySelectorAll('.mobile-arrow.active').forEach(arrow => {
                arrow.classList.remove('active');
            });
        }
    });
    
    // Close dropdowns when clicking on a link inside dropdown
    document.querySelectorAll('.dropdown-menu a').forEach(link => {
        link.addEventListener('click', function() {
            const dropdown = this.closest('.dropdown');
            if (dropdown) {
                dropdown.classList.remove('active');
                const arrow = dropdown.querySelector('.mobile-arrow');
                if (arrow) arrow.classList.remove('active');
            }
        });
    });
    
    // Close dropdowns when pressing Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.dropdown.active').forEach(item => {
                item.classList.remove('active');
            });
            document.querySelectorAll('.mobile-arrow.active').forEach(arrow => {
                arrow.classList.remove('active');
            });
        }
    });
    
    // Close dropdowns when window is resized to desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 991) {
            document.querySelectorAll('.dropdown.active').forEach(item => {
                item.classList.remove('active');
            });
            document.querySelectorAll('.mobile-arrow.active').forEach(arrow => {
                arrow.classList.remove('active');
            });
        }
    });
    
    console.log('Mobile dropdowns initialized');
}
// Simple Mobile Dropdown - GUARANTEED TO WORK
function handleServicesClick(e) {
    // Check if on mobile
    if (window.innerWidth <= 991) {
        e.preventDefault();
        
        const dropdown = e.target.closest('.dropdown');
        const isActive = dropdown.classList.contains('active');
        
        // Close all other dropdowns
        document.querySelectorAll('.dropdown.active').forEach(item => {
            if (item !== dropdown) {
                item.classList.remove('active');
            }
        });
        
        // Toggle current dropdown
        dropdown.classList.toggle('active');
        
        // Prevent link navigation on mobile
        return false;
    }
    // On desktop, allow normal link behavior
    return true;
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Mobile dropdown ready!');
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown.active').forEach(item => {
                item.classList.remove('active');
            });
        }
    });
    
    // Close dropdowns when pressing Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.dropdown.active').forEach(item => {
                item.classList.remove('active');
            });
        }
    });
});

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initMobileDropdowns();
});
// ===== SWIPER SLIDER =====
function initSwiperSlider() {
    const testimonialSlider = document.querySelector('.testimonial-slider');
    
    if (testimonialSlider) {
        new Swiper(testimonialSlider, {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                992: {
                    slidesPerView: 1,
                }
            }
        });
    }
}

// ===== SCROLL ANIMATIONS =====
// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    // Header scroll effect
    const header = document.getElementById('header');
    
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // FIXED: Service cards animation (appear only once)
    const serviceCards = document.querySelectorAll('.service-card[data-aos]');
    
    if (serviceCards.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add class when in view
                    entry.target.classList.add('animated');
                    // IMPORTANT: Stop observing after animation
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        serviceCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }
    
    // Other elements (optional)
    const otherElements = document.querySelectorAll('[data-aos]:not(.service-card)');
    
    if (otherElements.length > 0) {
        const observer2 = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        otherElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer2.observe(el);
        });
    }
}
// ===== UPDATE CURRENT YEAR =====
function initCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ===== NEWSLETTER FORM =====
function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (!email) {
                showNotification('Please enter your email address', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            emailInput.value = '';
            
            // In a real application, you would send the data to your server here
            // Example: fetch('/api/newsletter', { method: 'POST', body: JSON.stringify({ email }) })
        });
    }
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#28A745' : '#DC3545'};
        color: white;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add notification animations to CSS
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);

// ===== GSAP ANIMATIONS =====
function initGSAPAnimations() {
    // Check if GSAP is loaded
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn('GSAP not loaded, skipping advanced animations');
        return;
    }
    
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Animate floating elements in hero
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((element, index) => {
        gsap.to(element, {
            y: -20,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
            delay: index * 0.5
        });
    });
    
    // Animate service cards on scroll
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power2.out"
        });
    });
    
    // Animate process timeline
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach((step, index) => {
        gsap.from(step, {
            scrollTrigger: {
                trigger: step,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            x: index % 2 === 0 ? -100 : 100,
            opacity: 0,
            duration: 1,
            delay: index * 0.2,
            ease: "power2.out"
        });
    });
    
    // Parallax effect for hero
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        gsap.to(heroContent, {
            scrollTrigger: {
                trigger: '.hero',
                start: "top top",
                end: "bottom top",
                scrub: true
            },
            y: 100,
            ease: "none"
        });
    }
}

// ===== ADDITIONAL UTILITY FUNCTIONS =====

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.getAttribute('data-src');
                if (src) {
                    img.src = src;
                    img.classList.add('loaded');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Form validation helper
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            highlightError(input);
        } else {
            removeError(input);
            
            // Email validation
            if (input.type === 'email' && !isValidEmail(input.value)) {
                isValid = false;
                highlightError(input, 'Please enter a valid email address');
            }
            
            // Phone validation (basic)
            if (input.type === 'tel' && !isValidPhone(input.value)) {
                isValid = false;
                highlightError(input, 'Please enter a valid phone number');
            }
        }
    });
    
    return isValid;
}

function highlightError(element, message = 'This field is required') {
    element.style.borderColor = '#DC3545';
    
    // Remove existing error message
    const existingError = element.nextElementSibling;
    if (existingError && existingError.classList.contains('error-message')) {
        existingError.remove();
    }
    
    // Add error message
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    error.style.cssText = `
        color: #DC3545;
        font-size: 0.8rem;
        margin-top: 0.25rem;
    `;
    
    element.parentNode.insertBefore(error, element.nextSibling);
}

function removeError(element) {
    element.style.borderColor = '';
    
    const error = element.nextElementSibling;
    if (error && error.classList.contains('error-message')) {
        error.remove();
    }
}

function isValidPhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/[\s\-\(\)]/g, ''));
}
// ===== SERVICES PAGE SPECIFIC JAVASCRIPT =====

function initServicesPage() {
    console.log('Initializing Services Page');
    
    // Services Navigation
    initServicesNavigation();
    
    // Package Selection
    initPackageSelection();
    
    // Smooth scrolling for anchor links
    initSmoothScrolling();
    
    // Active section tracking
    initActiveSectionTracking();
}

// Services Navigation
function initServicesNavigation() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const sections = {
        'core-services': document.getElementById('core-services'),
        'advanced-services': document.getElementById('advanced-services'),
        'analytics-services': document.getElementById('analytics-services'),
        'packages': document.getElementById('packages')
    };
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get target section
            const target = this.getAttribute('href').substring(1);
            
            if (sections[target]) {
                // Smooth scroll to section
                sections[target].scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Package Selection
function initPackageSelection() {
    const packageButtons = document.querySelectorAll('.package-select');
    
    packageButtons.forEach(button => {
        button.addEventListener('click', function() {
            const packageId = this.getAttribute('data-package');
            
            // Remove selected class from all packages
            document.querySelectorAll('.package-card').forEach(card => {
                card.classList.remove('selected');
            });
            
            // Add selected class to current package
            const packageCard = this.closest('.package-card');
            packageCard.classList.add('selected');
            
            // Show confirmation
            const packageName = packageCard.querySelector('.package-title').textContent;
            const packagePrice = packageCard.querySelector('.package-price').textContent;
            
            showPackageModal(packageName, packagePrice, packageId);
        });
    });
}

function showPackageModal(name, price, id) {
    // Create modal HTML
    const modalHTML = `
        <div class="package-modal" id="packageModal">
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Selected Package</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="package-summary">
                        <h4>${name}</h4>
                        <div class="package-price-modal">${price}</div>
                        <p>This package has been selected. You'll be redirected to the contact form to proceed.</p>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" id="cancelPackage">Cancel</button>
                    <button class="btn-primary" id="confirmPackage">Proceed to Contact</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHTML;
    document.body.appendChild(modalContainer);
    document.body.style.overflow = 'hidden';
    
    // Add modal styles
    const modalStyles = `
        .package-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
        }
        
        .modal-content {
            position: relative;
            background-color: white;
            border-radius: var(--radius-lg);
            width: 90%;
            max-width: 500px;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: var(--shadow-xl);
            z-index: 10000;
            animation: slideUp 0.3s ease;
        }
        
        @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        .modal-header {
            padding: 1.5rem;
            border-bottom: 1px solid #E9ECEF;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .modal-header h3 {
            margin: 0;
            color: var(--primary-color);
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            color: var(--text-light);
            cursor: pointer;
            padding: 0;
            line-height: 1;
        }
        
        .modal-body {
            padding: 2rem;
        }
        
        .package-summary {
            text-align: center;
        }
        
        .package-summary h4 {
            color: var(--primary-color);
            margin-bottom: 1rem;
        }
        
        .package-price-modal {
            font-size: 2rem;
            font-weight: 700;
            color: var(--accent-color);
            margin-bottom: 1.5rem;
        }
        
        .modal-footer {
            padding: 1.5rem;
            border-top: 1px solid #E9ECEF;
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
        }
        
        .modal-footer button {
            padding: 0.75rem 2rem;
            border-radius: var(--radius-md);
            border: none;
            font-family: var(--font-heading);
            font-weight: 600;
            cursor: pointer;
            transition: all var(--transition-fast);
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = modalStyles;
    document.head.appendChild(styleSheet);
    
    // Modal functionality
    const modal = document.getElementById('packageModal');
    const closeBtn = modal.querySelector('.modal-close');
    const cancelBtn = modal.querySelector('#cancelPackage');
    const confirmBtn = modal.querySelector('#confirmPackage');
    
    function closeModal() {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(modal);
            document.body.style.overflow = '';
        }, 300);
    }
    
    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    
    confirmBtn.addEventListener('click', function() {
        // Redirect to contact page with package parameter
        window.location.href = `contact.html?package=${id}&name=${encodeURIComponent(name)}&price=${encodeURIComponent(price)}`;
    });
    
    // Close modal when clicking outside
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '#!') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                
                // Calculate header height
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = targetPosition - headerHeight - 20;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Active Section Tracking
function initActiveSectionTracking() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.category-btn');
    
    function makeActive(link) {
        navLinks.forEach(btn => btn.classList.remove('active'));
        link.classList.add('active');
    }
    
    function checkSectionInView() {
        const scrollPosition = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                const correspondingLink = document.querySelector(`.category-btn[href="#${sectionId}"]`);
                if (correspondingLink) {
                    makeActive(correspondingLink);
                }
            }
        });
    }
    
    window.addEventListener('scroll', checkSectionInView);
    checkSectionInView(); // Initial check
}

// Initialize when DOM is loaded
if (document.querySelector('.services-page')) {
    document.addEventListener('DOMContentLoaded', initServicesPage);
}
// ===== CASE STUDIES PAGE SPECIFIC JAVASCRIPT =====

function initCaseStudiesPage() {
    console.log('Initializing Case Studies Page');
    
    // Case Studies Filtering
    initCaseStudiesFilter();
    
    // FAQ Accordion
    initFAQAccordion();
    
    // Timeline Animation
    initTimelineAnimation();
    
    // Smooth Scrolling
    initCaseStudiesSmoothScroll();
    
    // Active Filter Tracking
    initActiveFilterTracking();
    
    // Print Functionality
    initPrintFunctionality();
}

// Case Studies Filtering
function initCaseStudiesFilter() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const caseStudies = document.querySelectorAll('.case-study-card');
    
    if (!filterTabs.length || !caseStudies.length) return;
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Filter case studies
            caseStudies.forEach(study => {
                if (filterValue === 'all') {
                    study.style.display = 'block';
                    setTimeout(() => {
                        study.style.opacity = '1';
                        study.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    const categories = study.getAttribute('data-category');
                    if (categories.includes(filterValue)) {
                        study.style.display = 'block';
                        setTimeout(() => {
                            study.style.opacity = '1';
                            study.style.transform = 'translateY(0) scale(1)';
                        }, 50);
                    } else {
                        study.style.opacity = '0';
                        study.style.transform = 'translateY(20px) scale(0.95)';
                        setTimeout(() => {
                            study.style.display = 'none';
                        }, 300);
                    }
                }
            });
            
            // Update URL hash
            updateURLHash(filterValue);
        });
    });
    
    // Check URL for initial filter
    const urlHash = window.location.hash.substring(1);
    if (urlHash) {
        const correspondingTab = document.querySelector(`.filter-tab[data-filter="${urlHash}"]`);
        if (correspondingTab) {
            correspondingTab.click();
        }
    }
}

function updateURLHash(filter) {
    if (filter === 'all') {
        history.replaceState(null, null, ' ');
    } else {
        history.replaceState(null, null, `#${filter}`);
    }
}

// FAQ Accordion
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    otherAnswer.style.maxHeight = null;
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
            const answer = item.querySelector('.faq-answer');
            
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = null;
            }
        });
    });
}

// Timeline Animation
function initTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        observer.observe(item);
    });
}

// Smooth Scrolling for Case Studies
function initCaseStudiesSmoothScroll() {
    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href === '#!') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                
                // Calculate offset
                const headerHeight = document.querySelector('.header').offsetHeight;
                const filterHeight = document.querySelector('.case-study-filters').offsetHeight;
                const totalOffset = headerHeight + filterHeight + 20;
                
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = targetPosition - totalOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Handle filter tabs with smooth scroll
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Smooth scroll to case studies section
            const caseStudiesSection = document.querySelector('.case-studies-grid');
            if (caseStudiesSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const filterHeight = document.querySelector('.case-study-filters').offsetHeight;
                const totalOffset = headerHeight + filterHeight + 20;
                
                const sectionPosition = caseStudiesSection.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = sectionPosition - totalOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Active Filter Tracking on Scroll
function initActiveFilterTracking() {
    const caseStudies = document.querySelectorAll('.case-study-card');
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    if (!caseStudies.length || !filterTabs.length) return;
    
    function updateActiveFilter() {
        const scrollPosition = window.pageYOffset + window.innerHeight / 3;
        
        // Find the case study currently in view
        let activeCategory = 'all';
        
        caseStudies.forEach(study => {
            if (study.style.display !== 'none') {
                const studyTop = study.offsetTop;
                const studyBottom = studyTop + study.offsetHeight;
                
                if (scrollPosition >= studyTop && scrollPosition <= studyBottom) {
                    const category = study.getAttribute('data-category');
                    if (category) {
                        // Get the first category
                        activeCategory = category.split(' ')[0];
                    }
                }
            }
        });
        
        // Update active tab
        filterTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-filter') === activeCategory) {
                tab.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveFilter);
    updateActiveFilter(); // Initial check
}

// Print Functionality
function initPrintFunctionality() {
    const printButtons = document.querySelectorAll('.btn-print');
    
    printButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the case study card
            const caseStudyCard = this.closest('.case-study-card');
            
            // Create print window
            const printWindow = window.open('', '_blank');
            const printContent = caseStudyCard.innerHTML;
            
            // Add print styles
            const printStyles = `
                <style>
                    body {
                        font-family: 'Open Sans', sans-serif;
                        line-height: 1.6;
                        color: #333;
                        padding: 2rem;
                        max-width: 800px;
                        margin: 0 auto;
                    }
                    
                    h1, h2, h3, h4, h5, h6 {
                        font-family: 'Montserrat', sans-serif;
                        color: #0F1B37;
                    }
                    
                    .case-study-category {
                        background-color: #00AEEF;
                        color: white;
                        padding: 0.5rem 1rem;
                        border-radius: 4px;
                        display: inline-block;
                        margin-bottom: 1rem;
                    }
                    
                    .case-study-summary {
                        display: grid;
                        grid-template-columns: repeat(2, 1fr);
                        gap: 1rem;
                        margin: 2rem 0;
                        padding: 1rem;
                        background-color: #f8f9fa;
                        border-radius: 8px;
                    }
                    
                    .summary-item {
                        text-align: center;
                        padding: 1rem;
                        background-color: white;
                        border-radius: 6px;
                    }
                    
                    .summary-value {
                        font-size: 1.5rem;
                        font-weight: bold;
                        color: #FF6B35;
                    }
                    
                    .result-card {
                        background-color: #f8f9fa;
                        padding: 1rem;
                        border-radius: 6px;
                        margin-bottom: 1rem;
                        border-left: 4px solid #28a745;
                    }
                    
                    .case-study-testimonial {
                        background-color: #f8f9fa;
                        padding: 2rem;
                        border-radius: 8px;
                        margin: 2rem 0;
                        font-style: italic;
                        border-left: 4px solid #00AEEF;
                    }
                    
                    @media print {
                        .no-print {
                            display: none !important;
                        }
                        
                        a[href]::after {
                            content: " (" attr(href) ")";
                        }
                    }
                </style>
            `;
            
            // Add company header
            const companyHeader = `
                <div style="text-align: center; margin-bottom: 3rem; border-bottom: 3px solid #0F1B37; padding-bottom: 1rem;">
                    <h1 style="color: #0F1B37; margin-bottom: 0.5rem;">TechbyHIT Digital Marketing Agency</h1>
                    <p style="color: #6C757D; margin-bottom: 1rem;">Case Study Report</p>
                    <p style="color: #6C757D; font-size: 0.9rem;">Generated on ${new Date().toLocaleDateString()}</p>
                </div>
            `;
            
            // Add print button
            const printButton = '<button onclick="window.print();" style="position: fixed; top: 20px; right: 20px; padding: 10px 20px; background-color: #0F1B37; color: white; border: none; border-radius: 4px; cursor: pointer; z-index: 10000;">Print This Case Study</button>';
            
            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Case Study - TechbyHIT</title>
                    ${printStyles}
                </head>
                <body>
                    ${printButton}
                    ${companyHeader}
                    ${printContent}
                    <div style="text-align: center; margin-top: 3rem; padding-top: 2rem; border-top: 1px solid #ddd; color: #6C757D; font-size: 0.9rem;">
                        <p>© ${new Date().getFullYear()} TechbyHIT Digital Marketing Agency. All rights reserved.</p>
                        <p>Contact: +91 7719606181 | contact@techbyhit.com</p>
                    </div>
                </body>
                </html>
            `);
            
            printWindow.document.close();
        });
    });
}

// Share Functionality
function initShareFunctionality() {
    const shareButtons = document.querySelectorAll('.btn-share');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const caseStudyCard = this.closest('.case-study-card');
            const title = caseStudyCard.querySelector('.case-study-title').textContent;
            const url = window.location.href.split('#')[0] + '#' + caseStudyCard.id;
            const text = `Check out this case study from TechbyHIT: ${title}`;
            
            if (navigator.share) {
                // Use Web Share API if available
                navigator.share({
                    title: title,
                    text: text,
                    url: url
                });
            } else {
                // Fallback to clipboard
                navigator.clipboard.writeText(`${text}\n${url}`).then(() => {
                    alert('Link copied to clipboard!');
                });
            }
        });
    });
}

// Initialize on page load
if (document.querySelector('.case-studies-page')) {
    document.addEventListener('DOMContentLoaded', initCaseStudiesPage);
}

// Add to main initialization
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('case-studies.html') || 
        document.querySelector('.case-studies-hero')) {
        initCaseStudiesPage();
    }
});
// ===== BLOG PAGE JAVASCRIPT =====

function initBlogPage() {
    console.log('Initializing Blog Page');
    
    // Blog Filtering
    initBlogFilter();
    
    // Newsletter Form
    initNewsletterForm();
    
    // Read Time Calculation
    initReadTimeCalculation();
    
    // Share Functionality
    initBlogShare();
    
    // Infinite Scroll (Optional)
    initInfiniteScroll();
    
    // Search Functionality
    initBlogSearch();
}

// Blog Filtering
function initBlogFilter() {
    const filterButtons = document.querySelectorAll('.category-filter');
    const blogPosts = document.querySelectorAll('.blog-post-card');
    const featuredPost = document.querySelector('.featured-post');
    
    if (!filterButtons.length || !blogPosts.length) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Show/hide featured post
            if (filterValue === 'all') {
                if (featuredPost) featuredPost.style.display = 'grid';
            } else {
                if (featuredPost) featuredPost.style.display = 'none';
            }
            
            // Filter blog posts
            blogPosts.forEach(post => {
                if (filterValue === 'all') {
                    post.style.display = 'block';
                    setTimeout(() => {
                        post.style.opacity = '1';
                        post.style.transform = 'translateY(0) rotateX(0)';
                    }, 50);
                } else {
                    const categories = post.getAttribute('data-category');
                    if (categories === filterValue) {
                        post.style.display = 'block';
                        setTimeout(() => {
                            post.style.opacity = '1';
                            post.style.transform = 'translateY(0) rotateX(0)';
                        }, 50);
                    } else {
                        post.style.opacity = '0';
                        post.style.transform = 'translateY(20px) rotateX(-10deg)';
                        setTimeout(() => {
                            post.style.display = 'none';
                        }, 300);
                    }
                }
            });
            
            // Update URL hash
            updateBlogURLHash(filterValue);
        });
    });
    
    // Check URL for initial filter
    const urlHash = window.location.hash.substring(1);
    if (urlHash) {
        const correspondingButton = document.querySelector(`.category-filter[data-filter="${urlHash}"]`);
        if (correspondingButton) {
            correspondingButton.click();
        }
    }
}

function updateBlogURLHash(filter) {
    if (filter === 'all') {
        history.replaceState(null, null, ' ');
    } else {
        history.replaceState(null, null, `#${filter}`);
    }
}

// Newsletter Form
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('.newsletter-input');
        const email = emailInput.value.trim();
        
        if (!email) {
            showNotification('Please enter your email address', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('.btn-newsletter');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showNotification('Successfully subscribed to newsletter!', 'success');
            emailInput.value = '';
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Read Time Calculation
function initReadTimeCalculation() {
    const blogPosts = document.querySelectorAll('.blog-post-card');
    
    blogPosts.forEach(post => {
        const excerpt = post.querySelector('.post-excerpt');
        if (!excerpt) return;
        
        const text = excerpt.textContent;
        const words = text.split(/\s+/).length;
        const readTime = Math.ceil(words / 200); // Average reading speed: 200 words per minute
        
        const readTimeElement = post.querySelector('.post-read-time');
        if (readTimeElement) {
            const timeSpan = readTimeElement.querySelector('span');
            if (timeSpan) {
                timeSpan.textContent = `${readTime} min read`;
            }
        }
    });
}

// Blog Share Functionality
function initBlogShare() {
    const shareButtons = document.querySelectorAll('.btn-share');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const blogPost = this.closest('.blog-post-card');
            const title = blogPost.querySelector('.post-title').textContent;
            const url = window.location.href;
            const text = `Check out this article: ${title}`;
            
            if (navigator.share) {
                // Use Web Share API if available
                navigator.share({
                    title: title,
                    text: text,
                    url: url
                });
            } else {
                // Fallback to clipboard
                navigator.clipboard.writeText(`${text}\n${url}`).then(() => {
                    showNotification('Link copied to clipboard!', 'success');
                });
            }
        });
    });
}

// Infinite Scroll (Optional)
function initInfiniteScroll() {
    let isLoading = false;
    let page = 1;
    
    window.addEventListener('scroll', () => {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
        
        if (scrollTop + clientHeight >= scrollHeight - 500 && !isLoading) {
            loadMorePosts();
        }
    });
    
    async function loadMorePosts() {
        isLoading = true;
        
        // Show loading indicator
        const blogPosts = document.querySelector('.blog-posts');
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'loading-indicator';
        loadingDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading more articles...';
        blogPosts.appendChild(loadingDiv);
        
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // In a real application, you would fetch data from your server
            // const response = await fetch(`/api/blog/posts?page=${page}`);
            // const newPosts = await response.json();
            
            // For demo purposes, we'll just add a message
            loadingDiv.remove();
            
            const noMorePosts = document.createElement('div');
            noMorePosts.className = 'no-more-posts';
            noMorePosts.innerHTML = '<p>No more articles to load. Check back soon!</p>';
            blogPosts.appendChild(noMorePosts);
            
            page++;
        } catch (error) {
            console.error('Error loading more posts:', error);
            loadingDiv.remove();
            showNotification('Error loading more articles', 'error');
        } finally {
            isLoading = false;
        }
    }
}

// Blog Search Functionality
function initBlogSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.placeholder = 'Search articles...';
    searchInput.className = 'blog-search-input';
    searchInput.style.cssText = `
        padding: 0.75rem 1.5rem;
        border: 2px solid #E9ECEF;
        border-radius: var(--radius-md);
        font-family: var(--font-body);
        font-size: 1rem;
        width: 100%;
        max-width: 400px;
        margin: 1rem auto;
        display: block;
    `;
    
    // Add search input to blog categories section
    const categoriesSection = document.querySelector('.blog-categories .container');
    if (categoriesSection) {
        categoriesSection.appendChild(searchInput);
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const blogPosts = document.querySelectorAll('.blog-post-card');
            const featuredPost = document.querySelector('.featured-post');
            
            let visibleCount = 0;
            
            // Show/hide featured post
            if (featuredPost) {
                const featuredTitle = featuredPost.querySelector('.featured-title').textContent.toLowerCase();
                const featuredExcerpt = featuredPost.querySelector('.featured-excerpt').textContent.toLowerCase();
                
                if (searchTerm === '' || featuredTitle.includes(searchTerm) || featuredExcerpt.includes(searchTerm)) {
                    featuredPost.style.display = 'grid';
                    visibleCount++;
                } else {
                    featuredPost.style.display = 'none';
                }
            }
            
            // Filter blog posts
            blogPosts.forEach(post => {
                const title = post.querySelector('.post-title').textContent.toLowerCase();
                const excerpt = post.querySelector('.post-excerpt').textContent.toLowerCase();
                const category = post.querySelector('.post-category').textContent.toLowerCase();
                
                if (searchTerm === '' || title.includes(searchTerm) || excerpt.includes(searchTerm) || category.includes(searchTerm)) {
                    post.style.display = 'block';
                    visibleCount++;
                } else {
                    post.style.display = 'none';
                }
            });
            
            // Show no results message
            const noResults = document.querySelector('.no-results');
            if (visibleCount === 0 && searchTerm !== '') {
                if (!noResults) {
                    const blogGrid = document.querySelector('.blog-grid .container');
                    const noResultsDiv = document.createElement('div');
                    noResultsDiv.className = 'no-results';
                    noResultsDiv.innerHTML = `
                        <h3>No articles found</h3>
                        <p>Try searching with different keywords or browse by category.</p>
                    `;
                    blogGrid.appendChild(noResultsDiv);
                }
            } else if (noResults) {
                noResults.remove();
            }
        });
    }
}

// ===== ABOUT PAGE JAVASCRIPT =====

function initAboutPage() {
    console.log('Initializing About Page');
    
    // Team Member Interactions
    initTeamMemberInteractions();
    
    // Milestone Counter Animation
    initMilestoneCounters();
    
    // Value Card Animations
    initValueCardAnimations();
    
    // Company Timeline Animation
    initCompanyTimeline();
    
    // Client Logo Animation
    initClientLogoAnimation();
    
    // Stats Counter Animation
    initStatsCounter();
}

// Team Member Interactions
function initTeamMemberInteractions() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
        card.addEventListener('click', function() {
            const name = this.querySelector('.team-name').textContent;
            const role = this.querySelector('.team-role').textContent;
            
            showTeamMemberModal(name, role, this.innerHTML);
        });
    });
}

function showTeamMemberModal(name, role, content) {
    const modalHTML = `
        <div class="team-modal" id="teamModal">
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${name}</h3>
                    <p>${role}</p>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalHTML;
    document.body.appendChild(modalContainer);
    document.body.style.overflow = 'hidden';
    
    // Add modal styles
    const modalStyles = `
        .team-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
            padding: 1rem;
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.7);
            backdrop-filter: blur(5px);
        }
        
        .modal-content {
            position: relative;
            background-color: white;
            border-radius: var(--radius-xl);
            width: 90%;
            max-width: 600px;
            max-height: 90vh;
            overflow-y: auto;
            z-index: 10000;
            animation: slideUp 0.3s ease;
            box-shadow: var(--shadow-xxl);
        }
        
        .modal-header {
            padding: 2rem 2rem 1rem;
            border-bottom: 1px solid #E9ECEF;
        }
        
        .modal-header h3 {
            margin: 0 0 0.5rem;
            color: var(--primary-color);
            font-size: 1.8rem;
        }
        
        .modal-header p {
            margin: 0;
            color: var(--secondary-color);
            font-weight: 600;
        }
        
        .modal-close {
            position: absolute;
            top: 1.5rem;
            right: 1.5rem;
            background: none;
            border: none;
            font-size: 1.5rem;
            color: var(--text-light);
            cursor: pointer;
            padding: 0;
            line-height: 1;
        }
        
        .modal-body {
            padding: 2rem;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = modalStyles;
    document.head.appendChild(styleSheet);
    
    // Modal functionality
    const modal = document.getElementById('teamModal');
    const closeBtn = modal.querySelector('.modal-close');
    
    function closeModal() {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(modal);
            document.body.style.overflow = '';
        }, 300);
    }
    
    closeBtn.addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Milestone Counters
function initMilestoneCounters() {
    const milestoneItems = document.querySelectorAll('.milestone-year');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const yearElement = entry.target;
                const targetYear = parseInt(yearElement.textContent);
                let currentYear = 0;
                
                const counter = setInterval(() => {
                    currentYear += Math.ceil(targetYear / 50);
                    if (currentYear >= targetYear) {
                        currentYear = targetYear;
                        clearInterval(counter);
                    }
                    yearElement.textContent = currentYear;
                }, 30);
                
                observer.unobserve(yearElement);
            }
        });
    }, { threshold: 0.5 });
    
    milestoneItems.forEach(item => observer.observe(item));
}

// Value Card Animations
function initValueCardAnimations() {
    const valueCards = document.querySelectorAll('.value-card');
    
    valueCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(card);
    });
}

// Company Timeline Animation
function initCompanyTimeline() {
    const timelineYears = document.querySelectorAll('.timeline-year');
    
    timelineYears.forEach((year, index) => {
        year.style.opacity = '0';
        year.style.transform = 'translateX(-20px)';
        year.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(year);
    });
}

// Client Logo Animation
function initClientLogoAnimation() {
    const clientLogos = document.querySelectorAll('.client-logo-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    clientLogos.forEach(logo => {
        logo.style.opacity = '0';
        logo.style.transform = 'translateY(20px)';
        logo.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(logo);
    });
}

// Stats Counter Animation
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statElement = entry.target;
                const target = parseInt(statElement.textContent.replace(/[^0-9]/g, ''));
                let current = 0;
                
                const increment = target / 100;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    statElement.textContent = Math.floor(current).toLocaleString();
                }, 20);
                
                observer.unobserve(statElement);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Utility Functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.
                padding: 1rem 1.5rem;
        background-color: ${type === 'error' ? '#FF6B6B' : type === 'success' ? '#51CF66' : '#339AF0'};
        color: white;
        border-radius: var(--radius-md);
        z-index: 10000;
        animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
        box-shadow: var(--shadow-lg);
        font-family: var(--font-body);
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ===== COMMON UTILITIES =====

// Initialize based on current page
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('blog') || currentPage.includes('blog.html')) {
        initBlogPage();
    }
    
    if (currentPage.includes('about') || currentPage.includes('about.html')) {
        initAboutPage();
    }
    
    // Common initialization
    initCommonFeatures();
});

// Common features for both pages
function initCommonFeatures() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Lazy loading images
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // Add animation to elements when they come into view
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animated');
            }
        });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Initial check
}

// ===== RESPONSIVE MENU =====

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!menuToggle || !navMenu) return;
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
}

// ===== BACK TO TOP BUTTON =====

function initBackToTop() {
    const backToTopButton = document.querySelector('.back-to-top');
    
    if (!backToTopButton) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== DARK MODE TOGGLE =====

function initDarkMode() {
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    if (!darkModeToggle) return;
    
    // Check for saved theme or use device preference
    const currentTheme = localStorage.getItem('theme') || 
                        (prefersDarkScheme.matches ? 'dark' : 'light');
    
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    darkModeToggle.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme');
        
        if (theme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

// ===== FORM VALIDATION =====

function initFormValidation() {
    const forms = document.querySelectorAll('.contact-form, .newsletter-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            let isValid = true;
            const inputs = this.querySelectorAll('input[required], textarea[required]');
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('error');
                    
                    // Add error message
                    let errorMessage = input.parentElement.querySelector('.error-message');
                    if (!errorMessage) {
                        errorMessage = document.createElement('span');
                        errorMessage.className = 'error-message';
                        errorMessage.textContent = 'This field is required';
                        input.parentElement.appendChild(errorMessage);
                    }
                } else {
                    input.classList.remove('error');
                    
                    // Remove error message
                    const errorMessage = input.parentElement.querySelector('.error-message');
                    if (errorMessage) {
                        errorMessage.remove();
                    }
                    
                    // Email validation
                    if (input.type === 'email' && !isValidEmail(input.value)) {
                        isValid = false;
                        input.classList.add('error');
                        
                        let errorMessage = input.parentElement.querySelector('.error-message');
                        if (!errorMessage) {
                            errorMessage = document.createElement('span');
                            errorMessage.className = 'error-message';
                            errorMessage.textContent = 'Please enter a valid email';
                            input.parentElement.appendChild(errorMessage);
                        }
                    }
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                showNotification('Please fill in all required fields correctly', 'error');
            }
        });
        
        // Real-time validation
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                this.classList.remove('error');
                
                const errorMessage = this.parentElement.querySelector('.error-message');
                if (errorMessage) {
                    errorMessage.remove();
                }
            });
        });
    });
}

// ===== TOOLTIP INITIALIZATION =====

function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltipText = this.getAttribute('data-tooltip');
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = tooltipText;
            
            // Position tooltip
            const rect = this.getBoundingClientRect();
            tooltip.style.position = 'fixed';
            tooltip.style.top = (rect.top - 40) + 'px';
            tooltip.style.left = (rect.left + rect.width / 2) + 'px';
            tooltip.style.transform = 'translateX(-50%)';
            
            document.body.appendChild(tooltip);
            
            // Add styles
            if (!document.querySelector('#tooltip-styles')) {
                const style = document.createElement('style');
                style.id = 'tooltip-styles';
                style.textContent = `
                    .custom-tooltip {
                        background-color: var(--primary-color);
                        color: white;
                        padding: 0.5rem 1rem;
                        border-radius: var(--radius-sm);
                        font-size: 0.85rem;
                        z-index: 10000;
                        white-space: nowrap;
                        box-shadow: var(--shadow-md);
                        animation: fadeIn 0.2s ease;
                    }
                    
                    .custom-tooltip::before {
                        content: '';
                        position: absolute;
                        bottom: -5px;
                        left: 50%;
                        transform: translateX(-50%);
                        border-width: 5px 5px 0;
                        border-style: solid;
                        border-color: var(--primary-color) transparent transparent transparent;
                    }
                `;
                document.head.appendChild(style);
            }
            
            this.tooltipElement = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this.tooltipElement && this.tooltipElement.parentNode) {
                this.tooltipElement.parentNode.removeChild(this.tooltipElement);
                this.tooltipElement = null;
            }
        });
    });
}

// ===== IMAGE LIGHTBOX =====

function initLightbox() {
    const galleryImages = document.querySelectorAll('.gallery-image, .story-image img');
    
    galleryImages.forEach(img => {
        img.style.cursor = 'pointer';
        
        img.addEventListener('click', function() {
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-overlay"></div>
                <div class="lightbox-content">
                    <img src="${this.src}" alt="${this.alt || 'Image'}">
                    <button class="lightbox-close">&times;</button>
                    <div class="lightbox-caption">${this.alt || ''}</div>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            // Add lightbox styles
            if (!document.querySelector('#lightbox-styles')) {
                const style = document.createElement('style');
                style.id = 'lightbox-styles';
                style.textContent = `
                    .lightbox {
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background-color: rgba(0, 0, 0, 0.9);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        z-index: 10000;
                        animation: fadeIn 0.3s ease;
                    }
                    
                    .lightbox-overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                    }
                    
                    .lightbox-content {
                        position: relative;
                        max-width: 90%;
                        max-height: 90%;
                        animation: zoomIn 0.3s ease;
                    }
                    
                    .lightbox-content img {
                        max-width: 100%;
                        max-height: 90vh;
                        display: block;
                        border-radius: var(--radius-sm);
                    }
                    
                    .lightbox-close {
                        position: absolute;
                        top: -40px;
                        right: 0;
                        background: none;
                        border: none;
                        color: white;
                        font-size: 2rem;
                        cursor: pointer;
                        padding: 0;
                        line-height: 1;
                    }
                    
                    .lightbox-caption {
                        position: absolute;
                        bottom: -40px;
                        left: 0;
                        right: 0;
                        text-align: center;
                        color: white;
                        padding: 0.5rem;
                    }
                    
                    @keyframes zoomIn {
                        from { transform: scale(0.8); opacity: 0; }
                        to { transform: scale(1); opacity: 1; }
                    }
                `;
                document.head.appendChild(style);
            }
            
            // Close functionality
            const closeBtn = lightbox.querySelector('.lightbox-close');
            const overlay = lightbox.querySelector('.lightbox-overlay');
            
            function closeLightbox() {
                lightbox.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    if (lightbox.parentNode) {
                        lightbox.parentNode.removeChild(lightbox);
                        document.body.style.overflow = '';
                    }
                }, 300);
            }
            
            closeBtn.addEventListener('click', closeLightbox);
            overlay.addEventListener('click', closeLightbox);
            
            // Close with Escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    closeLightbox();
                }
            });
        });
    });
}

// ===== PERFORMANCE OPTIMIZATIONS =====

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for resize events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimize scroll events
window.addEventListener('scroll', debounce(() => {
    // Update any scroll-dependent elements
    const scrollPosition = window.pageYOffset;
    // Your scroll-dependent code here
}, 100));

// Optimize resize events
window.addEventListener('resize', throttle(() => {
    // Handle responsive layout changes
    // Your resize-dependent code here
}, 250));

// ===== SERVICE WORKER FOR OFFLINE SUPPORT =====

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('ServiceWorker registration successful');
        }).catch(err => {
            console.log('ServiceWorker registration failed: ', err);
        });
    });
}

// ===== ANALYTICS AND TRACKING =====

function initAnalytics() {
    // Track page views
    const trackPageView = () => {
        if (typeof gtag !== 'undefined') {
            gtag('config', 'GA_MEASUREMENT_ID', {
                page_path: window.location.pathname,
            });
        }
    };
    
    // Track outbound links
    document.querySelectorAll('a[href^="http"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const url = this.getAttribute('href');
            if (typeof gtag !== 'undefined') {
                gtag('event', 'click', {
                    event_category: 'outbound',
                    event_label: url,
                    transport_type: 'beacon',
                });
            }
        });
    });
    
    trackPageView();
}

// ===== EXPORT FUNCTIONS FOR GLOBAL USE =====

window.BlogUtils = {
    initBlogPage,
    initBlogFilter,
    initNewsletterForm
};

window.AboutUtils = {
    initAboutPage,
    initTeamMemberInteractions,
    initMilestoneCounters
};

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing all features...');
    
    initCommonFeatures();
    initMobileMenu();
    initBackToTop();
    initDarkMode();
    initFormValidation();
    initTooltips();
    initLightbox();
    
    // Check current page and initialize page-specific features
    const path = window.location.pathname;
    
    if (path.includes('blog')) {
        initBlogPage();
    } else if (path.includes('about')) {
        initAboutPage();
    }
});
// ===== ADMIN PORTAL IN HEADER =====

function initHeaderAdminPortal() {
    const adminPortalBtn = document.getElementById('adminPortalBtn');
    const adminMiniPanel = document.getElementById('adminMiniPanel');
    const adminCloseBtn = adminMiniPanel?.querySelector('.admin-mini-close');
    const fullDashboardBtn = document.getElementById('fullDashboardBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const adminBtnText = document.getElementById('adminBtnText');
    
    if (!adminPortalBtn || !adminMiniPanel) return;
    
    // Check if user is logged in
    const isLoggedIn = checkAdminLoginStatus();
    updateAdminButtonState(isLoggedIn);
    
    // Toggle admin panel
    adminPortalBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        
        if (!isLoggedIn) {
            // If not logged in, redirect to login page
            window.location.href = 'admin-login.html';
            return;
        }
        
        adminMiniPanel.classList.toggle('show');
        
        // Add overlay for mobile
        if (window.innerWidth <= 768) {
            let overlay = document.querySelector('.admin-panel-overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.className = 'admin-panel-overlay';
                document.body.appendChild(overlay);
            }
            overlay.classList.toggle('show');
            
            // Close on overlay click
            overlay.addEventListener('click', closeAdminPanel);
        }
    });
    
    // Close admin panel
    if (adminCloseBtn) {
        adminCloseBtn.addEventListener('click', closeAdminPanel);
    }
    
    function closeAdminPanel() {
        adminMiniPanel.classList.remove('show');
        const overlay = document.querySelector('.admin-panel-overlay');
        if (overlay) {
            overlay.classList.remove('show');
        }
    }
    
    // Close panel when clicking outside
    document.addEventListener('click', function(e) {
        if (!adminMiniPanel.contains(e.target) && !adminPortalBtn.contains(e.target)) {
            closeAdminPanel();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAdminPanel();
        }
    });
    
    // Full Dashboard Button
    if (fullDashboardBtn) {
        fullDashboardBtn.addEventListener('click', function() {
            window.location.href = 'admin-dashboard.html';
        });
    }
    
    // Logout Button
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to logout?')) {
                sessionStorage.removeItem('adminLoggedIn');
                sessionStorage.removeItem('adminUser');
                updateAdminButtonState(false);
                closeAdminPanel();
                window.location.reload();
            }
        });
    }
    
    // Update button state based on login status
    function updateAdminButtonState(loggedIn) {
        if (loggedIn) {
            adminPortalBtn.classList.add('logged-in');
            if (adminBtnText) {
                adminBtnText.textContent = 'Admin Panel';
            }
            if (logoutBtn) {
                logoutBtn.style.display = 'block';
            }
            loadAdminMiniStats();
        } else {
            adminPortalBtn.classList.remove('logged-in');
            if (adminBtnText) {
                adminBtnText.textContent = 'Admin Login';
            }
            if (logoutBtn) {
                logoutBtn.style.display = 'none';
            }
        }
    }
    
    // Load quick stats for mini panel
    async function loadAdminMiniStats() {
        try {
            // Mock data - in real app, fetch from API
            const stats = {
                leads: 245,
                revenue: '2.4M'
            };
            
            // Update stats in UI
            const miniStats = document.querySelectorAll('.mini-stat');
            if (miniStats.length >= 2) {
                miniStats[0].querySelector('strong').textContent = stats.leads;
                miniStats[1].querySelector('strong').textContent = '₹' + stats.revenue;
            }
        } catch (error) {
            console.error('Error loading admin mini stats:', error);
        }
    }
}

// Check admin login status
function checkAdminLoginStatus() {
    return sessionStorage.getItem('adminLoggedIn') === 'true' || 
           localStorage.getItem('adminLoggedIn') === 'true';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initHeaderAdminPortal();
});