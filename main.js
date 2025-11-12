// Fixoria Main JavaScript File
// Handles all interactive functionality and animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initHeroAnimations();
    initScrollAnimations();
    initStatsCounters();
    initServiceCards();
    initSmoothScrolling();
    
    console.log('Fixoria platform initialized successfully');
});

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            
            // Animate menu icon
            const icon = mobileMenuBtn.querySelector('svg');
            if (icon) {
                anime({
                    targets: icon,
                    rotate: mobileMenu.classList.contains('hidden') ? 0 : 180,
                    duration: 300,
                    easing: 'easeInOutQuad'
                });
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.add('hidden');
            }
        });
    }
}

// Hero Section Animations
function initHeroAnimations() {
    const heroText = document.getElementById('hero-text');
    if (heroText) {
        // Typewriter effect for hero text
        const typed = new Typed('#hero-text', {
            strings: [
                'Connect. Create. Grow.',
                'India\'s Freelance Hub',
                'Quality Work, Secured'
            ],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 2000,
            startDelay: 500,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
    
    // Floating animation for hero elements
    anime({
        targets: '.floating-element',
        translateY: [-10, 10],
        duration: 4000,
        easing: 'easeInOutSine',
        direction: 'alternate',
        loop: true
    });
}

// Scroll-triggered Animations
function initScrollAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                anime({
                    targets: element,
                    opacity: [0, 1],
                    translateY: [30, 0],
                    duration: 800,
                    easing: 'easeOutQuart',
                    delay: anime.stagger(100)
                });
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in-up').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
    
    // Service cards stagger animation
    const serviceCards = document.querySelectorAll('.card-hover');
    serviceCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: card,
                scale: 1.02,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: card,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
    });
}

// Stats Counter Animation
function initStatsCounters() {
    const counters = document.querySelectorAll('.stats-counter');
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                
                anime({
                    targets: { count: 0 },
                    count: target,
                    duration: duration,
                    easing: 'easeOutQuart',
                    update: function(anim) {
                        const value = Math.floor(anim.animatables[0].target.count);
                        counter.textContent = value.toLocaleString();
                    }
                });
                
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Service Cards Interactions
function initServiceCards() {
    const serviceCards = document.querySelectorAll('.card-hover');
    
    serviceCards.forEach(card => {
        // Add click handler for service cards
        card.addEventListener('click', function() {
            const serviceName = card.querySelector('h3').textContent;
            showServiceModal(serviceName);
        });
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            anime({
                targets: card,
                translateY: -8,
                boxShadow: '0 20px 40px rgba(139, 69, 19, 0.15)',
                duration: 300,
                easing: 'easeOutQuart'
            });
            
            // Animate service icon
            const icon = card.querySelector('.service-icon svg');
            if (icon) {
                anime({
                    targets: icon,
                    scale: 1.1,
                    rotate: 5,
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            }
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: card,
                translateY: 0,
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                duration: 300,
                easing: 'easeOutQuart'
            });
            
            // Reset icon animation
            const icon = card.querySelector('.service-icon svg');
            if (icon) {
                anime({
                    targets: icon,
                    scale: 1,
                    rotate: 0,
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            }
        });
    });
}

// Service Modal
function showServiceModal(serviceName) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-md w-full mx-4 transform scale-95 opacity-0" id="modal-content">
            <div class="text-center">
                <div class="w-16 h-16 bg-deep-saffron rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                </div>
                <h3 class="font-display text-2xl font-bold text-rich-brown mb-4">${serviceName}</h3>
                <p class="text-warm-gray mb-6">Discover talented ${serviceName.toLowerCase()} professionals on Fixoria. Browse profiles, compare portfolios, and find the perfect match for your project.</p>
                <div class="flex flex-col sm:flex-row gap-3">
                    <button onclick="window.location.href='services.html'" class="btn-primary text-white px-6 py-3 rounded-full font-semibold flex-1">
                        Browse Services
                    </button>
                    <button onclick="closeModal()" class="border-2 border-terracotta text-terracotta px-6 py-3 rounded-full font-semibold flex-1 hover:bg-terracotta hover:text-white transition-all">
                        Close
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate modal appearance
    anime({
        targets: modal,
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    anime({
        targets: '#modal-content',
        scale: [0.95, 1],
        opacity: [0, 1],
        duration: 400,
        easing: 'easeOutBack',
        delay: 100
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Store modal reference for closing
    window.currentModal = modal;
}

// Close Modal Function
function closeModal() {
    if (window.currentModal) {
        anime({
            targets: window.currentModal,
            opacity: [1, 0],
            duration: 200,
            easing: 'easeInQuart',
            complete: function() {
                window.currentModal.remove();
                window.currentModal = null;
            }
        });
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed header
                
                anime({
                    targets: document.documentElement,
                    scrollTop: offsetTop,
                    duration: 800,
                    easing: 'easeInOutQuart'
                });
            }
        });
    });
}

// Navigation Bar Scroll Effect
function initNavigationEffects() {
    const nav = document.querySelector('nav');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            nav.classList.add('shadow-lg');
            nav.style.backgroundColor = 'rgba(245, 241, 232, 0.98)';
        } else {
            nav.classList.remove('shadow-lg');
            nav.style.backgroundColor = 'rgba(245, 241, 232, 0.95)';
        }
        
        lastScrollY = currentScrollY;
    });
}

// Button Hover Effects
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn-primary, .border-2');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                duration: 200,
                easing: 'easeOutQuart'
            });
        });
        
        button.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuart'
            });
        });
    });
}

// Form Validation Utilities
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300`;
    
    switch(type) {
        case 'success':
            notification.classList.add('bg-forest-green', 'text-white');
            break;
        case 'error':
            notification.classList.add('bg-red-500', 'text-white');
            break;
        case 'warning':
            notification.classList.add('bg-deep-saffron', 'text-white');
            break;
        default:
            notification.classList.add('bg-blue-500', 'text-white');
    }
    
    notification.innerHTML = `
        <div class="flex items-center">
            <span class="flex-1">${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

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

// Initialize additional effects when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initNavigationEffects();
    initButtonEffects();
});

// Export functions for use in other pages
window.Fixoria = {
    showNotification,
    validateEmail,
    validatePhone,
    formatCurrency,
    formatDate,
    debounce,
    closeModal
};