// ==========================================
// Main JavaScript - Interactivity
// ==========================================

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Close mobile menu when a link is clicked
    const mobileMenuLinks = mobileMenu?.querySelectorAll('a');
    if (mobileMenuLinks) {
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
            });
        });
    }
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // Skip if it's just '#'
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Update active nav link
            updateActiveNavLink(href);
        }
    });
});

// Update Active Navigation Link
function updateActiveNavLink(id) {
    // Remove active class from all links
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
    });

    // Add active class to current link
    const activeLink = document.querySelector(`nav a[href="${id}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Intersection Observer for Fade-in Effects
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            entry.target.classList.add('section-visible');
        }
    });
}, observerOptions);

// Observe all project cards and service cards
document.querySelectorAll('.bg-gray-50.rounded-2xl, .bg-white.rounded-2xl').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    observer.observe(card);
});

// Active Navigation Link on Scroll
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    // Update nav links
    document.querySelectorAll('nav a[href^="#"]').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Update navigation style on scroll
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('shadow-md');
    } else {
        nav.classList.remove('shadow-md');
    }
});

// Add staggered animation to tech cards
function animateTechCards() {
    const cards = document.querySelectorAll('.tech-card');
    cards.forEach((card, index) => {
        card.style.animation = `slideInRight 0.8s ease-out ${0.1 * (index + 1)}s both`;
    });
}

// Call on load
window.addEventListener('load', animateTechCards);

// Keyboard Navigation
document.addEventListener('keydown', function(e) {
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu) {
            mobileMenu.classList.add('hidden');
        }
    }
});

// Parallax Effect (Optional)
// Uncomment to enable subtle parallax on scroll
/*
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-sphere');

    parallaxElements.forEach((element, index) => {
        element.style.transform = `translateY(${scrolled * 0.5 * (index + 1)}px)`;
    });
});
*/

// Handle Window Resize for Responsive Behavior
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Recheck animations on resize
        const mobileMenu = document.getElementById('mobile-menu');
        if (window.innerWidth > 768 && mobileMenu) {
            mobileMenu.classList.add('hidden');
        }
    }, 250);
});

// Log successful load
console.log('김형기 포트폴리오 웹사이트가 로드되었습니다.');
