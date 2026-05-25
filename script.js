        // ========== PAGE NAVIGATION ==========
        function navigateTo(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => page.classList.remove('active'));

            // Show selected page
            const selectedPage = document.getElementById(pageId);
            if (selectedPage) {
                selectedPage.classList.add('active');
                window.scrollTo(0, 0);
                closeMobileMenu();
                updateActiveNav(pageId);
            }
        }

        function navigateToSection(pageId, sectionId) {
            navigateTo(pageId);

            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                setTimeout(() => {
                    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 50);
            }
        }

        // ========== UPDATE ACTIVE NAV LINK ==========
        function updateActiveNav(pageId) {
            const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
            navLinks.forEach(link => {
                if (link.getAttribute('data-page') === pageId) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }

        // ========== HAMBURGER MENU ==========
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open', mobileMenu.classList.contains('active'));
        });

        function closeMobileMenu() {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            const isClickInside = mobileMenu.contains(e.target) || hamburger.contains(e.target);
            if (!isClickInside && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        // ========== WHATSAPP INTEGRATION ==========
        function openWhatsApp(serviceName = '') {
            const phoneNumber = '917310536621';
            const defaultMessage = 'Hi Createch Lab! I would like to know more about your services.';
            const quoteMessage = `Hi Createch Lab! I would like to get a quote for ${serviceName}.`;
            const message = encodeURIComponent(serviceName ? quoteMessage : defaultMessage);
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
            window.open(whatsappUrl, '_blank');
        }

        // ========== CONTACT FORM SUBMISSION ==========
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone').value;
                const subject = document.getElementById('subject').value;
                const message = document.getElementById('message').value;

                const whatsappMessage = encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nSubject: ${subject}\n\nMessage:\n${message}`
                );

                const phoneNumber = '917310536621';
                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;
                window.open(whatsappUrl, '_blank');

                contactForm.reset();
                alert('Thank you for your message! We will contact you soon.');
            });
        }
