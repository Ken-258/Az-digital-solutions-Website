document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.getElementById('nav-links');
    const hamburgerMenu = document.getElementById('hamburger-menu');

    function closeMenu() {
        if (navLinks && hamburgerMenu) {
            navLinks.classList.remove('active');
            hamburgerMenu.classList.remove('active');
            hamburgerMenu.setAttribute('aria-expanded', 'false');
        }
    }

    function openMenu() {
        if (navLinks && hamburgerMenu) {
            navLinks.classList.add('active');
            hamburgerMenu.classList.add('active');
            hamburgerMenu.setAttribute('aria-expanded', 'true');
        }
    }

    // Toggle hamburger menu
    if (hamburgerMenu && navLinks) {
        hamburgerMenu.addEventListener('click', function(event) {
            event.stopPropagation(); // Prevent click from immediately propagating to document
            if (navLinks.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Close menu when a nav link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) { // Only close on mobile if a link is clicked
                    closeMenu();
                }
            });
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (navLinks && hamburgerMenu && navLinks.classList.contains('active')) {
            const isClickInsideNav = navLinks.contains(event.target);
            const isClickOnHamburger = hamburgerMenu.contains(event.target);

            if (!isClickInsideNav && !isClickOnHamburger) {
                closeMenu();
            }
        }
    });


    //  Check window size change and if the menu is open
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeMenu(); // Ensure mobile menu is closed on larger screens
        }
    });

    // Project counter animation
    const counterElements = document.querySelectorAll('.counter'); 
    
    if (counterElements.length > 0) {
        counterElements.forEach(counterElement => {
            const targetText = counterElement.textContent; 
            const isK = targetText.toLowerCase().includes('k');
            const targetCount = parseInt(targetText.replace(/\D/g, '')); 

            if (!isNaN(targetCount)) {
                const finalTarget = isK ? targetCount * 1000 : targetCount;
                const animationDuration = 2000; 
                const steps = 100; 
                let currentCount = 0;
                const increment = Math.ceil(finalTarget / steps);
                let timer;

                function updateCounter() {
                    currentCount += increment;
                    if (currentCount >= finalTarget) {
                        // Ensure final display matches original format (e.g., 34k+, 5+)
                        let finalText = '';
                        if (isK) {
                            finalText = (finalTarget / 1000) + 'k+';
                        } else {
                            finalText = finalTarget + (targetText.endsWith('+') ? '+' : '');
                        }
                        counterElement.textContent = finalText;
                        clearInterval(timer);
                    } else {
                        let currentText = '';
                         if (isK) {
                            currentText = Math.floor(currentCount/1000) + 'k+';
                        } else {
                            currentText = currentCount + (targetText.endsWith('+') ? '+' : '');
                        }
                        counterElement.textContent = currentText;
                    }
                }
                
                const observer = new IntersectionObserver(entries => {
                    if (entries[0].isIntersecting) {
                        if (!timer && currentCount < finalTarget) { 
                           timer = setInterval(updateCounter, animationDuration / steps);
                        }
                        observer.unobserve(counterElement); 
                    }
                }, { threshold: 0.1 }); 

                observer.observe(counterElement);
            }
        });
    }

    // Basic form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            alert('Form submission simulated. In a real application, you would handle the form data here.');
        });
    }
});