// Navbar Sticky Logic
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
});

// Reveal Animations on Scroll
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Mobile Menu Toggle (Simplified)
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    // This is a simple toggle. In a real app, you'd probably use a more robust mobile menu
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'white';
        navLinks.style.padding = '20px';
        navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
    }
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Adjust for sticky navbar
                behavior: 'smooth'
            });
            // Close mobile menu if open
            if (window.innerWidth < 991) {
                navLinks.style.display = 'none';
            }
        }
    });
});

// Form Submission Handling
const inquiryForm = document.getElementById('inquiryForm');
const submitBtn = document.getElementById('submitBtn');

if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
        
        // Simulate an API call
        setTimeout(() => {
            submitBtn.innerHTML = 'Sent Successfully! <i class="fas fa-check"></i>';
            submitBtn.style.background = '#28a745';
            
            // Show a simple alert (can be replaced with a beautiful modal)
            alert('Thank you, ' + document.getElementById('pname').value + '! Your inquiry has been sent. We will contact you soon.');
            
            inquiryForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Send Inquiry <i class="fas fa-paper-plane"></i>';
                submitBtn.style.background = '';
            }, 3000);
        }, 1500);
    });
}

// Add a simple "Call Now" check for mobile
function handleMobileCall() {
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        // You could show a specialized mobile-only call bar here
        console.log('Mobile user detected');
    }
}
handleMobileCall();
