// Smooth scroll to booking section
function scrollToBooking() {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Update search functionality
function updateSearch() {
    const checkIn = document.getElementById('checkIn').value;
    const checkOut = document.getElementById('checkOut').value;
    const guests = document.getElementById('guests').value;
    
    alert(`Search Updated:\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}`);
}

// Booking form submission
document.getElementById('bookingForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = formData.get('name') || this.elements[0].value;
    
    alert(`Thank you, ${name}! Your booking request has been received. We will contact you shortly to confirm.`);
    this.reset();
});

// Mobile menu toggle (if navbar becomes hamburger)
function toggleNavMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Smooth fade-in animation for elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply observer to cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.room-card, .review-card, .amenity-item');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(card);
    });
});

// Book Now buttons functionality
document.querySelectorAll('.btn-book').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const roomType = this.closest('.room-card').querySelector('h3').textContent;
        document.querySelector('select[required]:first-of-type').value = roomType;
        scrollToBooking();
    });
});

// Add smooth hover effects
const roomCards = document.querySelectorAll('.room-card');
roomCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.2)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    });
});

// Price calculator (bonus feature)
function calculateTotal() {
    const checkIn = new Date(document.getElementById('checkIn').value);
    const checkOut = new Date(document.getElementById('checkOut').value);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 1;
}

// Dynamic review filter
function filterReviews(type) {
    const reviews = document.querySelectorAll('.review-card');
    reviews.forEach(review => {
        if (type === 'all') {
            review.style.display = 'block';
        } else if (type === 'excellent' && review.classList.contains('excellent')) {
            review.style.display = 'block';
        } else if (type === 'good' && review.classList.contains('good')) {
            review.style.display = 'block';
        } else {
            review.style.display = 'none';
        }
    });
}

// Active nav link highlight
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = 'var(--text-color)';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary-color)';
        }
    });
});

// Form validation
function validateBookingForm(form) {
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#f44336';
            isValid = false;
        } else {
            input.style.borderColor = '#e0e0e0';
        }
    });
    
    return isValid;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Currency formatting helper
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Load more reviews (simulated)
let reviewsLoaded = 6;
function loadMoreReviews() {
    const reviewsList = document.querySelector('.reviews-grid');
    if (reviewsLoaded < 19) {
        // In a real app, this would fetch more reviews from the server
        console.log('Loading more reviews...');
        reviewsLoaded += 3;
    }
}

// Countdown timer for special offers (example)
function startOfferTimer() {
    const endTime = new Date(new Date().getTime() + 24 * 60 * 60 * 1000).getTime();
    
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = endTime - now;
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        if (distance < 0) {
            clearInterval(timer);
        }
    }, 1000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Hotel Big Boss Website Loaded');
    
    // Add any initialization code here
    startOfferTimer();
    
    // Prevent form submission for demo
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            
            if (!isValidEmail(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            alert(`Thank you, ${name}!\n\nYour booking request has been submitted.\nWe will contact you at ${email} to confirm your reservation.`);
            this.reset();
        });
    }
});

// Utility: Get URL parameters
function getUrlParameter(name) {
    const url = new URL(window.location);
    return url.searchParams.get(name);
}

// Export functions for potential use
window.hotelApp = {
    scrollToBooking,
    updateSearch,
    toggleNavMenu,
    calculateTotal,
    filterReviews,
    formatCurrency,
    loadMoreReviews
};
