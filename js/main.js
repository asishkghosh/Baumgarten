// Initialize website functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
    
    // CTA Button functionality
    const ctaPrimary = document.getElementById('cta-primary');
    const ctaSecondary = document.getElementById('cta-secondary');
    
    if (ctaPrimary) {
        ctaPrimary.addEventListener('click', function() {
            // Scroll to contact form
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    if (ctaSecondary) {
        ctaSecondary.addEventListener('click', function() {
            // Open WhatsApp or scroll to contact
            const whatsappNumber = '+4940123456789';
            const message = 'Hallo! Ich interessiere mich für eine kostenlose Beratung bei der Fahrschule Baumgarten.';
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }
    
    // License card interactions
    const licenseCards = document.querySelectorAll('#licenses .bg-white');
    licenseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Form submission handling
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const licenseClass = this.querySelector('select').value;
            const message = this.querySelector('textarea').value;
            
            // Basic validation
            if (!name || !email || !licenseClass) {
                alert('Bitte füllen Sie alle Pflichtfelder aus.');
                return;
            }
            
            // Simulate form submission
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Wird gesendet...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                alert('Vielen Dank für Ihre Anmeldung! Wir werden uns bald bei Ihnen melden.');
                this.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }
    
    // Theory appointment booking
    const appointmentButtons = document.querySelectorAll('#theory button');
    appointmentButtons.forEach(button => {
        button.addEventListener('click', function() {
            const appointmentCard = this.closest('.border');
            const date = appointmentCard.querySelector('h4').textContent;
            const time = appointmentCard.querySelector('p').textContent;
            
            if (confirm(`Möchten Sie sich für ${date} ${time} anmelden?`)) {
                alert('Anmeldung erfolgreich! Sie erhalten eine Bestätigung per E-Mail.');
            }
        });
    });
    
    // Pricing package selection
    const pricingButtons = document.querySelectorAll('#prices button');
    pricingButtons.forEach(button => {
        button.addEventListener('click', function() {
            const packageCard = this.closest('.bg-white');
            const packageName = packageCard.querySelector('h3').textContent;
            
            if (confirm(`Möchten Sie das ${packageName} buchen?`)) {
                // Scroll to contact form
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    contactSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Pre-fill the form with selected package
                    setTimeout(() => {
                        const messageField = document.querySelector('#contact textarea');
                        if (messageField) {
                            messageField.value = `Ich interessiere mich für das ${packageName}. Bitte kontaktieren Sie mich für weitere Informationen.`;
                        }
                    }, 500);
                }
            }
        });
    });
    
    // Scroll animations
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
    
    // Observe sections for scroll animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Header background change on scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('bg-white', 'shadow-lg');
        } else {
            header.classList.remove('shadow-lg');
        }
    });
    
    // WhatsApp integration
    const whatsappLinks = document.querySelectorAll('a[href*="whatsapp"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const phoneNumber = '+4940123456789';
            const message = 'Hallo! Ich interessiere mich für einen Führerschein bei der Fahrschule Baumgarten.';
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    });
    
    // Social media links
    const socialLinks = document.querySelectorAll('footer a[href="#"]');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const icon = this.querySelector('i');
            if (icon) {
                const platform = icon.classList.contains('fa-facebook') ? 'Facebook' :
                               icon.classList.contains('fa-instagram') ? 'Instagram' :
                               icon.classList.contains('fa-whatsapp') ? 'WhatsApp' : 'Social Media';
                alert(`${platform} Profil wird in einem neuen Tab geöffnet.`);
            }
        });
    });
    
    // Video fullscreen functionality
    const videoButtons = document.querySelectorAll('#videos button');
    videoButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Find the video element in the same card
            const videoCard = this.closest('.group');
            const video = videoCard.querySelector('video');
            
            if (video) {
                // Request fullscreen
                if (video.requestFullscreen) {
                    video.requestFullscreen();
                } else if (video.webkitRequestFullscreen) {
                    video.webkitRequestFullscreen();
                } else if (video.mozRequestFullScreen) {
                    video.mozRequestFullScreen();
                } else if (video.msRequestFullscreen) {
                    video.msRequestFullscreen();
                }
                
                // Play the video when entering fullscreen
                video.play();
            }
        });
    });
    
    // Handle fullscreen change events
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);
    
    function handleFullscreenChange() {
        const isFullscreen = !!(document.fullscreenElement || 
                               document.webkitFullscreenElement || 
                               document.mozFullScreenElement || 
                               document.msFullscreenElement);
        
        if (!isFullscreen) {
            // Pause all videos when exiting fullscreen
            const videos = document.querySelectorAll('video');
            videos.forEach(video => {
                video.pause();
            });
        }
    }
});

// Utility functions
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500' :
        type === 'error' ? 'bg-red-500' :
        'bg-baumgarten-teal'
    } text-white`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Add any keyboard shortcuts here if needed
});
