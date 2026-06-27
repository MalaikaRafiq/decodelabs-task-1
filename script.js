/**
 * Aethera Web Application Frontend Logic - script.js
 * Vanilla JavaScript (ES6) for simple, accessible, and high-performance interactivity.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Navigation Drawer (Mobile Hamburger Menu)
    // ==========================================================================
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    /**
     * Toggles the mobile navigation drawer visibility and handles ARIA attributes.
     */
    const toggleNavigation = () => {
        const isOpen = nav.classList.contains('active');
        
        // Update class states
        navToggle.classList.toggle('active');
        nav.classList.toggle('active');
        
        // Accessibility update
        navToggle.setAttribute('aria-expanded', !isOpen);
        
        // Prevent body scrolling when menu is open
        document.body.style.overflow = isOpen ? '' : 'hidden';
    };

    /**
     * Closes the mobile navigation drawer.
     */
    const closeNavigation = () => {
        navToggle.classList.remove('active');
        nav.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    // Toggle menu click handler
    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleNavigation();
    });

    // Close menu when clicking a navigation link
    navLinks.forEach(link => {
        link.addEventListener('click', closeNavigation);
    });

    // Close menu when clicking outside the navigation structure
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !navToggle.contains(e.target) && nav.classList.contains('active')) {
            closeNavigation();
        }
    });

    // Handle Escape key to close open navigation drawer
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            closeNavigation();
            navToggle.focus();
        }
    });


    // ==========================================================================
    // 2. Active Link Scroll Spy & Header Scroll Effects
    // ==========================================================================
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section[id]');
    
    /**
     * Updates active links depending on window scroll position and updates header shadow.
     */
    const handleScrollSpyAndHeader = () => {
        const scrollPosition = window.scrollY + 100; // Offset for header height

        // 1. Add bottom shadow to header once scrolled
        if (window.scrollY > 20) {
            header.style.boxShadow = 'var(--shadow-subtle)';
        } else {
            header.style.boxShadow = 'none';
        }

        // 2. Update active link depending on layout viewport section
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 80; // Header height offset
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', handleScrollSpyAndHeader);
    // Initial run on load
    handleScrollSpyAndHeader();


    // ==========================================================================
    // 3. Smooth Scrolling with Custom Offset Adjustment
    // ==========================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                const headerOffset = 70; // Fixed header height
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Focus styling for keyboard accessibility
                targetElement.setAttribute('tabindex', '-1');
                targetElement.focus({ preventScroll: true });
            }
        });
    });


    // ==========================================================================
    // 4. Client-side Form Validation & Success Interactive States
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formSuccessAlert = document.getElementById('form-success');
    const resetFormBtn = document.getElementById('reset-form-btn');
    
    // Inputs
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    // Error spans
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    /**
     * Show validation error for specific fields.
     */
    const showError = (input, errorSpan, message) => {
        input.classList.add('invalid');
        errorSpan.textContent = message;
        input.setAttribute('aria-invalid', 'true');
    };

    /**
     * Clear validation error states.
     */
    const clearError = (input, errorSpan) => {
        input.classList.remove('invalid');
        errorSpan.textContent = '';
        input.removeAttribute('aria-invalid');
    };

    /**
     * Validates individual field input.
     */
    const validateField = (input, errorSpan, validationFn, errorMessage) => {
        if (!validationFn(input.value.trim())) {
            showError(input, errorSpan, errorMessage);
            return false;
        } else {
            clearError(input, errorSpan);
            return true;
        }
    };

    // Helper validation functions
    const isNotEmpty = val => val.length > 0;
    const isMinLength = (val, len) => val.length >= len;
    const isValidEmail = val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

    // Dynamic field validation on input/keypress
    nameInput.addEventListener('input', () => {
        validateField(nameInput, nameError, val => isMinLength(val, 2), 'Name must be at least 2 characters.');
    });

    emailInput.addEventListener('input', () => {
        validateField(emailInput, emailError, isValidEmail, 'Please enter a valid email address.');
    });

    messageInput.addEventListener('input', () => {
        validateField(messageInput, messageError, val => isMinLength(val, 10), 'Message must be at least 10 characters.');
    });

    // Form submit listener
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate all fields
        const isNameValid = validateField(nameInput, nameError, val => isMinLength(val, 2), 'Name is required (min 2 characters).');
        const isEmailValid = validateField(emailInput, emailError, isValidEmail, 'Please enter a valid email address.');
        const isMessageValid = validateField(messageInput, messageError, val => isMinLength(val, 10), 'Message is required (min 10 characters).');

        if (isNameValid && isEmailValid && isMessageValid) {
            // Log for simulation
            console.log('Form submission valid! Data:', {
                name: nameInput.value,
                email: emailInput.value,
                message: messageInput.value
            });

            // Transition: Display success alert overlay
            formSuccessAlert.classList.add('active');
            formSuccessAlert.setAttribute('aria-hidden', 'false');
            
            // Disable inputs so they are not tabbed into when hidden
            contactForm.setAttribute('aria-hidden', 'true');
            nameInput.setAttribute('disabled', 'true');
            emailInput.setAttribute('disabled', 'true');
            messageInput.setAttribute('disabled', 'true');
            document.getElementById('submit-btn').setAttribute('disabled', 'true');
            
            // Focus success block for screen reader accessibility
            formSuccessAlert.focus();
        }
    });

    // Reset Form submit state
    resetFormBtn.addEventListener('click', () => {
        // Reset form inputs
        contactForm.reset();
        
        // Hide success alert
        formSuccessAlert.classList.remove('active');
        formSuccessAlert.setAttribute('aria-hidden', 'true');
        
        // Re-enable form fields
        contactForm.removeAttribute('aria-hidden');
        nameInput.removeAttribute('disabled');
        emailInput.removeAttribute('disabled');
        messageInput.removeAttribute('disabled');
        document.getElementById('submit-btn').removeAttribute('disabled');
        
        // Clear remaining errors
        clearError(nameInput, nameError);
        clearError(emailInput, emailError);
        clearError(messageInput, messageError);
        
        // Focus first field
        nameInput.focus();
    });
});
