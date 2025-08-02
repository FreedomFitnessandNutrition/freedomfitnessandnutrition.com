// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add click handlers for buttons
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle specific button actions
            const buttonText = this.textContent.toLowerCase();
            
            if (buttonText.includes('coach chey ai') || buttonText.includes('🤖')) {
                // Redirect to Coach Chey AI (placeholder)
                alert('Coach Chey AI feature coming soon! Contact us for early access.');
            } else if (buttonText.includes('book') || buttonText.includes('consultation')) {
                // Redirect to booking (placeholder)
                alert('Booking system coming soon! Please call us to schedule your consultation.');
            } else if (buttonText.includes('start') || buttonText.includes('vip') || buttonText.includes('month')) {
                // Membership signup (placeholder)
                alert('Membership signup coming soon! Contact us to get started today.');
            } else if (buttonText.includes('schedule') && buttonText.includes('inbody')) {
                // InBody scheduling (placeholder)
                alert('InBody scheduling coming soon! Call us to book your body composition analysis.');
            }
        });
    });
    
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .award-item, .membership-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.feature-card, .pricing-btn, .consultation-btn');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Mobile menu toggle (if needed in future)
    const createMobileMenu = () => {
        const navMenu = document.querySelector('.nav-menu');
        const navContainer = document.querySelector('.nav-container');
        
        if (window.innerWidth <= 768) {
            // Mobile menu logic can be added here
            console.log('Mobile view detected');
        }
    };
    
    window.addEventListener('resize', createMobileMenu);
    createMobileMenu();
});

// Contact form handling (placeholder)
function handleContact() {
    alert('Contact form coming soon! Please call us directly or visit our facility.');
}

// Newsletter signup (placeholder)
function handleNewsletter() {
    alert('Newsletter signup coming soon! Follow us on social media for updates.');
}

// Add some dynamic content
document.addEventListener('DOMContentLoaded', function() {
    // Add current year to footer
    const currentYear = new Date().getFullYear();
    const footerText = document.querySelector('.footer-bottom p');
    if (footerText) {
        footerText.textContent = `© ${currentYear} Freedom Fitness. All rights reserved.`;
    }
    
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Performance optimization
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Service worker can be added here for caching
        console.log('Service worker support detected');
    });
}

// Analytics placeholder
function trackEvent(eventName, eventData) {
    console.log('Event tracked:', eventName, eventData);
    // Google Analytics or other tracking can be added here
}

// Track button clicks
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'BUTTON') {
        trackEvent('button_click', {
            button_text: e.target.textContent,
            page_url: window.location.href
        });
    }
});

console.log('Freedom Fitness website loaded successfully!');
console.log('Coach Chey AI integration ready for deployment.');

