// =======================================================
//   CLEAN & FINAL SCRIPT - PIXELAURA PORTFOLIO
// =======================================================

// This "safety block" ensures the HTML is fully loaded before the script runs.
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. AOS (Animate on Scroll) Initialization ---
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out-cubic',
        once: true,
    });

    // --- 2. Custom Cursor Logic ---
    const cursor = document.querySelector('.custom-cursor');
    if (cursor) {
        document.addEventListener('mousemove', e => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        const hoverElements = document.querySelectorAll('a, button, .portfolio-item, .filter-button, .social-icon, .close-button');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
        });
    }

    // --- 3. Smooth Scrolling for Navigation Links ---
    const navLinks = document.querySelectorAll('.main-nav a[href^="#"], .cta-button[href^="#"]');
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                if (targetId === '#hero') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // --- 4. Portfolio Grid Filtering and Modal Logic ---
    const filterButtons = document.querySelectorAll('.filter-button');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const modal = document.getElementById('portfolioModal');
    
    if (modal) {
        const modalImage = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        const closeModalButton = document.querySelector('.modal .close-button');

        // Filtering logic
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const filter = button.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    item.style.display = 'none';
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                    }
                });
                AOS.refresh(); // Refresh AOS animations
            });
        });

        // Modal popup logic
        portfolioItems.forEach(item => {
            item.addEventListener('click', () => {
                modalImage.src = item.getAttribute('data-modal-img');
                modalTitle.textContent = item.getAttribute('data-modal-title');
                modalDescription.textContent = item.getAttribute('data-modal-desc');
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden'; // Stop background scrolling
            });
        });

        // Close modal logic
        if (closeModalButton) {
            closeModalButton.addEventListener('click', () => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // --- 5. Contact Form Submission (Placeholder) ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // TODO: Connect to a service like Formspree for live hosting
            alert('Thank you for your message! This form is a demo.');
            contactForm.reset();
        });
    }

    // --- 6. Footer Current Year ---
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
    
}); // --- END OF DOMContentLoaded ---