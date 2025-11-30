// ==================== Mobile Menu Toggle ====================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        mobileNav.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const mobileNavLinks = mobileNav.querySelectorAll('a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            mobileNav.classList.remove('active');
        });
    });
}

// ==================== Carousel Functionality ====================
class Carousel {
    constructor() {
        this.container = document.getElementById('carouselContainer');
        this.prevBtn = document.getElementById('carouselPrev');
        this.nextBtn = document.getElementById('carouselNext');
        this.indicators = document.querySelectorAll('.indicator');
        this.slides = document.querySelectorAll('.carousel-slide');
        
        this.currentIndex = 0;
        this.slideCount = this.slides.length;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000;
        
        
        this.init();
    }

    init() {
        if (!this.container || this.slideCount === 0) return;
        
        this.prevBtn?.addEventListener('click', () => this.prev());
        this.nextBtn?.addEventListener('click', () => this.next());
        
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });
        
      
        this.startAutoPlay();
        
      
        // this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
        // this.container.addEventListener('mouseleave', () => this.startAutoPlay());
    }

    updateCarousel() {
        
        const offset = -this.currentIndex * 100;
        this.container.style.transform = `translateX(${offset}%)`;
        this.container.style.transition = 'transform 0.5s ease-in-out';
        
        
        this.indicators.forEach((indicator, index) => {
            if (index === this.currentIndex) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.slideCount;
        this.updateCarousel();
        this.resetAutoPlay();
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.slideCount) % this.slideCount;
        this.updateCarousel();
        this.resetAutoPlay();
    }

    goToSlide(index) {
        this.currentIndex = index;
        this.updateCarousel();
        this.resetAutoPlay();
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => this.next(), this.autoPlayDelay);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new Carousel();
        updateCurrentYear();
    });
} else {
    new Carousel();
    updateCurrentYear();
}

// ==================== Footer Year Update ====================
function updateCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ==================== Smooth Scroll Enhancement ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ==================== Newsletter Form ====================
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('.newsletter-input');
        
        if (emailInput && emailInput.value) {
            // Simple validation
            if (isValidEmail(emailInput.value)) {
                // Show success message (could be enhanced with a toast)
                alert('Thank you for subscribing!');
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        }
    });
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ==================== Lazy Loading Images ====================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '1';
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== Keyboard Navigation for Carousel ====================
document.addEventListener('keydown', (e) => {
    const carousel = document.getElementById('carouselContainer');
    if (carousel) {
        if (e.key === 'ArrowLeft') {
            document.getElementById('carouselPrev').click();
        } else if (e.key === 'ArrowRight') {
            document.getElementById('carouselNext').click();
        }
    }
});

// ==================== Add Active State to Navigation ====================
document.addEventListener('DOMContentLoaded', () => {
    const currentLocation = location.pathname;
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentLocation) {
            link.classList.add('active');
        }
    });
});

// ==================== Accessibility: Focus Management ====================
const buttons = document.querySelectorAll('button, a');
buttons.forEach(button => {
    button.addEventListener('focus', () => {
        button.style.outline = '2px solid var(--woosley-blue)';
        button.style.outlineOffset = '2px';
    });
    
    button.addEventListener('blur', () => {
        button.style.outline = 'none';
    });
});

// ==================== Prevent Body Scroll When Mobile Menu is Open ====================
function toggleBodyScroll(isOpen) {
    if (isOpen) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

if (mobileMenuBtn && mobileNav) {
    const originalClickHandler = mobileMenuBtn.onclick;
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileNav.classList.contains('active');
        toggleBodyScroll(!isOpen);
    });
}

// ==================== Utility Functions ====================

// Debounce function for resize events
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

window.addEventListener('resize', debounce(() => {
}, 250));
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
