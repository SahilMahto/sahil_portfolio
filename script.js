/* =============================================
   SAHIL RAJ – PORTFOLIO JAVASCRIPT
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ---------- Floating Particles ----------
    const particlesContainer = document.getElementById('particles-container');
    const particleCount = 25;
    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        const size = Math.random() * 6 + 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = Math.random() * 20 + 15 + 's';
        p.style.animationDelay = Math.random() * 15 + 's';
        particlesContainer.appendChild(p);
    }

    // ---------- Navbar Scroll ----------
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero');

    const onScroll = () => {
        // Toggle scrolled class
        navbar.classList.toggle('scrolled', window.scrollY > 50);

        // Active link highlight
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---------- Mobile Nav Toggle ----------
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ---------- Scroll Reveal ----------
    const observerOptions = {
        root: null,
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger siblings
                const siblings = entry.target.parentElement.querySelectorAll('.animate-on-scroll');
                const idx = Array.from(siblings).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    
                    // Trigger Auto-Type for About Section paragraphs when they become visible
                    if (entry.target.classList.contains('about-text')) {
                        const paragraphs = entry.target.querySelectorAll('p');
                        paragraphs.forEach((p, pIdx) => {
                            // Store original HTML if not already stored
                            if (!p.dataset.originalHtml) {
                                p.dataset.originalHtml = p.innerHTML;
                                p.innerHTML = ''; // Clear text to prepare for typing
                                p.style.visibility = 'visible'; // Ensure paragraph block takes up space
                                p.style.minHeight = p.dataset.originalHeight || window.getComputedStyle(p).height;
                            }
                            
                            // Stagger the typing of each paragraph
                            setTimeout(() => {
                                let i = 0;
                                // We use a temporary element to type out HTML tags correctly without breaking them
                                const tempDiv = document.createElement('div');
                                tempDiv.innerHTML = p.dataset.originalHtml;
                                const textNodes = Array.from(tempDiv.childNodes);
                                
                                p.innerHTML = '';
                                
                                function typeNode(nodeIndex) {
                                    if (nodeIndex >= textNodes.length) return;
                                    
                                    const node = textNodes[nodeIndex];
                                    
                                    if (node.nodeType === Node.TEXT_NODE) {
                                        let charIndex = 0;
                                        const text = node.textContent;
                                        const typeChar = () => {
                                            if (charIndex < text.length) {
                                                p.appendChild(document.createTextNode(text.charAt(charIndex)));
                                                charIndex++;
                                                setTimeout(typeChar, 10); // Typing speed
                                            } else {
                                                typeNode(nodeIndex + 1);
                                            }
                                        };
                                        typeChar();
                                    } else {
                                        // If it's an element (like <strong>), append it empty and type inside it
                                        const clone = node.cloneNode(false);
                                        p.appendChild(clone);
                                        
                                        let charIndex = 0;
                                        const text = node.textContent;
                                        const typeChar = () => {
                                            if (charIndex < text.length) {
                                                clone.appendChild(document.createTextNode(text.charAt(charIndex)));
                                                charIndex++;
                                                setTimeout(typeChar, 15); // Slightly slower for bold text
                                            } else {
                                                typeNode(nodeIndex + 1);
                                            }
                                        };
                                        typeChar();
                                    }
                                }
                                
                                typeNode(0);
                                
                            }, pIdx * 800); // 800ms delay between paragraphs
                        });
                    }
                    
                }, idx * 100);

                // Animate skill bars when they become visible
                entry.target.querySelectorAll('.skill-fill').forEach(bar => {
                    bar.classList.add('animate');
                });

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    // ---------- Smooth Scroll for Safari ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ---------- Tilt Effect on Project Cards ----------
    const tiltCards = document.querySelectorAll('.project-card, .cert-card, .achievement-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-8px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ---------- Typed Effect for Hero Greeting ----------
    const greetingEl = document.querySelector('.hero-greeting');
    if (greetingEl) {
        const text = greetingEl.textContent;
        greetingEl.textContent = '';
        greetingEl.style.opacity = '1';
        greetingEl.style.transform = 'none';
        let i = 0;
        const typeSpeed = 60;
        const type = () => {
            if (i < text.length) {
                greetingEl.textContent += text.charAt(i);
                i++;
                setTimeout(type, typeSpeed);
            }
        };
        setTimeout(type, 800);
    }
});

// ---------- Certificate Modal Functions ----------
const certModal = document.getElementById('certModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');

function openCertModal(imageSrc, altText) {
    if (certModal && modalImage) {
        modalImage.src = imageSrc;
        modalImage.alt = altText;
        modalCaption.textContent = altText;
        certModal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling in background
    }
}

function closeCertModal() {
    if (certModal) {
        certModal.style.display = 'none';
        document.body.style.overflow = ''; // Restore scrolling
    }
}

// Close modal when clicking outside the image
window.addEventListener('click', (e) => {
    if (e.target === certModal) {
        closeCertModal();
    }
});

