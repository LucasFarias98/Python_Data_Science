
        document.addEventListener('DOMContentLoaded', function() {
            const navLinks = document.querySelectorAll('.nav-link');
            const sections = document.querySelectorAll('.section');
            const hamburger = document.getElementById('hamburger');
            const navLinksMobile = document.getElementById('navLinks');
 
         
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    
           
                    navLinks.forEach(l => l.classList.remove('active'));
                    sections.forEach(s => s.classList.remove('active'));
                    
                    // Add active class to clicked link
                    link.classList.add('active');
                    
                    // Show corresponding section
                    const targetSection = document.getElementById(link.dataset.section);
                    targetSection.classList.add('active');
                });
            });

      
            hamburger.addEventListener('click', () => {
                navLinksMobile.classList.toggle('active');
            });

          
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                document.querySelector('.navbar').style.transform = `translateY(${Math.min(scrolled * 0.5, 20)}px)`;
            });

            // Terminal typing effect for logo
            const logo = document.querySelector('.logo');
            const logoText = logo.textContent;
            logo.textContent = '';
            let i = 0;
            function typeWriter() {
                if (i < logoText.length) {
                    logo.textContent += logoText.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                }
            }
            setTimeout(typeWriter, 500);
        });
