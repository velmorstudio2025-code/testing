// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const viewButtons = document.querySelectorAll('.btn-view');
const contactForm = document.getElementById('contactForm');
const successModal = document.getElementById('successModal');
const closeModal = document.getElementById('closeModal');
const scrollIndicator = document.querySelector('.scroll-indicator');

// Toggle mobile menu
if (menuToggle && navLinks) {
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});
}

// Close mobile menu when clicking a link
if (navLinks) {
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});
}

// Filter portfolio items
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        // Filter projects
        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filterValue === 'all' || filterValue === category) {
                card.style.display = 'block';
                // Add animation for appearing cards
                card.style.animation = 'fadeIn 0.5s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Add CSS for fadeIn animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// View project buttons
viewButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // In a real implementation, this would open a project detail modal
        // For this demo, we'll simulate a consultation request
        successModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Pre-fill the contact form with project type
        const projectCard = this.closest('.project-card');
        const projectType = projectCard.getAttribute('data-category');
        const projectTitle = projectCard.querySelector('h3').textContent;
        
        // Set project type in the form if it exists
        const projectTypeSelect = document.getElementById('project-type');
        if (projectTypeSelect) {
            // Map our category to form values
            const typeMap = {
                'commercial': 'commercial',
                'social': 'social',
                'motion': 'motion',
                'corporate': 'corporate'
            };
            
            if (typeMap[projectType]) {
                projectTypeSelect.value = typeMap[projectType];
            }
        }
        
        // Scroll to contact form
        setTimeout(() => {
            document.getElementById('contact').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }, 500);
    });
});

// Handle contact form submission
if (contactForm) {
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const projectType = document.getElementById('project-type').value;
    const budget = document.getElementById('budget').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (!name || !email || !projectType || !budget || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // In a real application, you would send this data to a server
    // For this demo, we'll show a success modal
    successModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Reset form after a short delay
    setTimeout(() => {
        contactForm.reset();
    }, 1000);
    
    // Log form data (in real app, send to backend)
    console.log('Project Inquiry:', {
        name,
        email,
        projectType,
        budget,
        message,
        timestamp: new Date().toISOString()
    });
});
}

// Close success modal
if (closeModal && successModal) {
    closeModal.addEventListener('click', () => {
        successModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

// Close modal when clicking outside
if (successModal) {
    window.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile menu if open
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            
            // Calculate header height for offset
            const headerHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll indicator functionality
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        const portfolioSection = document.getElementById('work');
        const headerHeight = document.querySelector('.navbar').offsetHeight;
        const portfolioPosition = portfolioSection.offsetTop - headerHeight;
        
        window.scrollTo({
            top: portfolioPosition,
            behavior: 'smooth'
        });
    });
}

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.05)';
    }
    
    // Hide scroll indicator after scrolling down
    if (scrollIndicator) {
        if (window.scrollY > 300) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    }
});

// Project card hover effects enhancement
projectCards.forEach(card => {
    const image = card.querySelector('.project-image');
    
    card.addEventListener('mouseenter', () => {
        image.style.transform = 'scale(1.05)';
    });
    
    card.addEventListener('mouseleave', () => {
        image.style.transform = 'scale(1)';
    });
});

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .project-card, .pricing-card, .testimonial-card');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize elements with animation properties
document.addEventListener('DOMContentLoaded', () => {
    // Add animation properties to elements
    const animateElements = document.querySelectorAll('.service-card, .project-card, .pricing-card, .testimonial-card');
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Set current year in footer
    const yearElements = document.querySelectorAll('.current-year');
    if (yearElements.length > 0) {
        const currentYear = new Date().getFullYear();
        yearElements.forEach(el => {
            el.textContent = currentYear;
        });
    }
    
    // Initial animation check
    setTimeout(animateOnScroll, 300);
});

// Add scroll event listener for animations
window.addEventListener('scroll', animateOnScroll);

// Stats counter animation
let statsAnimationDone = false;
function animateStats() {
    if (statsAnimationDone) return;
    
    const stats = document.querySelectorAll('.stat h3');
    const statsSection = document.querySelector('.hero-stats');
    
    if (!statsSection) return;
    
    const statsPosition = statsSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    
    if (statsPosition < screenPosition) {
        stats.forEach(stat => {
            const target = parseInt(stat.textContent);
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + (stat.textContent.includes('+') ? '+' : '');
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + (stat.textContent.includes('+') ? '+' : '');
                }
            }, 30);
        });
        
        // Mark animation as done and remove event listener
        statsAnimationDone = true;
        window.removeEventListener('scroll', animateStats);
    }
}

// Add scroll event for stats animation
window.addEventListener('scroll', animateStats);

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        if (emailInput.value) {
            alert('Thank you for subscribing! You\'ll receive video tips and offers soon.');
            emailInput.value = '';
        }
    });
}

// Add visual feedback for form inputs
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// Add visual feedback for pricing cards
const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        if (!this.classList.contains('popular')) {
            this.style.borderColor = 'var(--primary)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        if (!this.classList.contains('popular')) {
            this.style.borderColor = '#EEE';
        }
    });
});