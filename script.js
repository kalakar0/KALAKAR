/**
 * Kalakar - Luxury Brand Theme
 * Interactive Functionality
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Product Color Switcher Logic ---
    const colorBtns = document.querySelectorAll('.color-btn');
    const productImages = document.querySelectorAll('.product-image');
    const colorNameDisplay = document.getElementById('color-name');
    
    // Map color codes to display names
    const colorNames = {
        'blue': 'Royal Blue',
        'maroon': 'Deep Maroon'
    };

    colorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 1. Remove active class from all buttons
            colorBtns.forEach(b => b.classList.remove('active'));
            
            // 2. Add active class to clicked button
            this.classList.add('active');
            
            // 3. Get selected color
            const selectedColor = this.getAttribute('data-color');
            
            // 4. Update text display
            if (colorNameDisplay && colorNames[selectedColor]) {
                colorNameDisplay.textContent = colorNames[selectedColor];
                
                // Add a subtle fade effect to text
                colorNameDisplay.style.opacity = '0.5';
                setTimeout(() => {
                    colorNameDisplay.style.opacity = '1';
                }, 200);
            }
            
            // 5. Switch Image
            productImages.forEach(img => {
                img.classList.remove('active');
                if (img.id === `img-${selectedColor}`) {
                    img.classList.add('active');
                }
            });
        });
    });

    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Account for fixed header height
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

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
            navbar.style.padding = '0.5rem 0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '1rem 0';
        }
    });
});
