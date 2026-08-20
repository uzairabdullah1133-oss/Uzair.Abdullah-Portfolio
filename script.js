document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation Toggle ---
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Optional: Animate hamburger icon if we had CSS for it
            navToggle.classList.toggle('open');

            // Change icon
            const icon = navToggle.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            } else {
                // Fallback if utilizing the span/CSS hamburger
                if (navLinks.classList.contains('active')) {
                    navToggle.innerHTML = '<i class="fas fa-times"></i>';
                } else {
                    navToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        });
    }

    // --- Close Menu on Link Click (Mobile) ---
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                navToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- Active Link Switching on Scroll ---
    const sections = document.querySelectorAll('section, header');
    const navLi = document.querySelectorAll('.nav-links li a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // 90px offset helps trigger the active state just before the section hits top
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLi.forEach(a => {
            a.classList.remove('active-link');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active-link');
            }
        });
    });


    // --- Scroll Animations (Intersection Observer) ---
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -20px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                // Remove if you want animations to replay on scroll up
                entry.target.classList.remove('active');
            }
        });
    }, revealOptions);

    const animatedElements = document.querySelectorAll(`
        .reveal, .fade-in-up, .slide-in-left, .slide-in-right, .scale-in, .stagger-item,
        .section-header, .project-card, .edu-card, .exp-card, .skills-category,
        .contact-wrapper, .about-content
    `);

    animatedElements.forEach(el => revealObserver.observe(el));

    // Special handling for Hero section
    const heroElements = document.querySelectorAll('[class*="hero-animate-"]');

    // Trigger hero animations immediately on load
    setTimeout(() => {
        heroElements.forEach(el => el.classList.add('active'));
    }, 100);

    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                // Re-enable animation on scroll back
                entry.target.classList.remove('active');
            }
        });
    }, { threshold: 0.1 });

    heroElements.forEach(el => heroObserver.observe(el));

    // Progressive reveal for skill items
    const skillItems = document.querySelectorAll('.skill-item');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index = Array.from(skillItems).indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 100);
            } else {
                entry.target.classList.remove('active');
            }
        });
    }, revealOptions);

    skillItems.forEach(item => skillObserver.observe(item));

    // --- Performance Optimization: Navbar Scroll Effect ---
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        const navbar = document.querySelector('.navbar');

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Theme Toggle Logic ---
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');

    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    // Toggle theme on click
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');

        if (body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    });



    // --- Form Submission Handling (WhatsApp + Email) ---
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // 1. WhatsApp Configuration
            // Format: Name: [Name], Email: [Email], Message: [Message]
            const waNumber = "923140408651"; // International format for 03140408651
            const waText = encodeURIComponent(`*New Portfolio Contact*\n\n*Name:* ${name}\n*Email:* ${email}\n*Message:* ${message}`);
            const waLink = `https://wa.me/${waNumber}?text=${waText}`;

            // 2. Email Configuration (Mailto)
            const subject = encodeURIComponent("New Portfolio Contact from " + name);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
            const mailtoLink = `mailto:uzair.abdullah1133@gmail.com?subject=${subject}&body=${body}`;

            // Action: Open WhatsApp in new tab AND open Email client
            // We open WhatsApp first as a popup/new tab
            window.open(waLink, '_blank');

            // Then trigger email client
            // Small delay to ensure browser handles the first request
            setTimeout(() => {
                window.location.href = mailtoLink;
            }, 1000);

            // Visual feedback
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = 'Opening WhatsApp & Email...';
            setTimeout(() => {
                btn.innerText = originalText;
                form.reset();
            }, 3000);
        });
        // --- Newsletter Form Handling (Footer) ---
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function (e) {
                e.preventDefault();

                const emailInput = this.querySelector('input[name="email"]');
                const submitBtn = this.querySelector('button');
                const originalBtnContent = submitBtn.innerHTML;

                // Visual feedback - loading
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                submitBtn.disabled = true;

                const formData = new FormData(this);

                // Using fetch to submit without page reload
                fetch(this.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                })
                    .then(response => {
                        if (response.ok) {
                            // Success
                            submitBtn.innerHTML = '<i class="fas fa-check"></i>';
                            submitBtn.style.backgroundColor = '#25D366';
                            emailInput.value = '';
                            emailInput.placeholder = 'Message Sent! ✨';

                            setTimeout(() => {
                                submitBtn.innerHTML = originalBtnContent;
                                submitBtn.style.backgroundColor = '';
                                submitBtn.disabled = false;
                                emailInput.placeholder = 'Email address';
                            }, 4000);
                        } else {
                            throw new Error('Submission failed');
                        }
                    })
                    .catch(error => {
                        // Usually fails locally due to CORS or 'file://' protocol
                        console.log('FormSubmit Error:', error);

                        // Fallback for local testing: Inform user it will work on host
                        submitBtn.innerHTML = '<i class="fas fa-info-circle"></i>';
                        emailInput.value = '';
                        emailInput.placeholder = 'Host required for Mail!';

                        setTimeout(() => {
                            submitBtn.innerHTML = originalBtnContent;
                            submitBtn.disabled = false;
                            emailInput.placeholder = 'Email address';
                        }, 4000);
                    });
            });
        }
    }

    // --- Voice Welcome Logic (Strict Scroll Trigger) ---
    const synth = window.speechSynthesis;
    let hasWelcomed = false;

    function playWelcome() {
        if (hasWelcomed) return;

        // This log will show in your browser console (F12) to confirm scrolling works
        console.log("User scrolled, playing welcome...");

        const text = "Welcome to Abdullah Malik's portfolio. Explore my work and skills.";
        const utterance = new SpeechSynthesisUtterance(text);

        const startSpeech = (voices) => {
            if (hasWelcomed) return;

            const preferredVoices = ['Google US English Male', 'Microsoft David', 'Microsoft Guy', 'Daniel'];
            let selectedVoice = voices.find(v => preferredVoices.some(pv => v.name.includes(pv)));

            if (!selectedVoice) {
                selectedVoice = voices.find(v => v.name.toLowerCase().includes('male'));
            }

            if (selectedVoice) utterance.voice = selectedVoice;

            utterance.pitch = 0.95;
            utterance.rate = 0.9;
            utterance.volume = 0.9;

            synth.cancel();
            synth.speak(utterance);
            hasWelcomed = true;

            // Remove specifically the scroll listener
            window.removeEventListener('scroll', playWelcome);
        };

        // Reliability: Handling voice loading
        let voices = synth.getVoices();
        if (voices.length === 0) {
            synth.onvoiceschanged = () => {
                startSpeech(synth.getVoices());
                synth.onvoiceschanged = null;
            };
        } else {
            startSpeech(voices);
        }
    }

    // Trigger ONLY on scroll
    window.addEventListener('scroll', playWelcome, { passive: true });
});

// --- Offer Letter Modal Logic (Global Scope) ---
let slideIndex = 1;

function openModal() {
    document.getElementById("offerModal").style.display = "block";
    showSlides(slideIndex);
}

function closeModal() {
    document.getElementById("offerModal").style.display = "none";
}

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("modal-slide");
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    if (slides.length > 0) {
        slides[slideIndex - 1].style.display = "block";
    }
}

// Close modal when clicking outside of it
window.onclick = function (event) {
    const modal = document.getElementById('offerModal');
    if (event.target == modal) {
        closeModal();
    }
}

// --- Chatbot Widget Logic ---
const chatbotBtn = document.getElementById('chatbotBtn');
const chatWidget = document.getElementById('chatWidget');
const closeChat = document.getElementById('closeChat');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const sendMessage = document.getElementById('sendMessage');

if (chatbotBtn && chatWidget) {
    // Toggle Chat visibility
    chatbotBtn.addEventListener('click', () => {
        chatWidget.classList.toggle('active');
        if (chatWidget.classList.contains('active')) {
            chatbotBtn.style.animation = 'none';
            setTimeout(() => chatInput.focus(), 100);
        } else {
            chatbotBtn.style.animation = 'jump 2s infinite ease-in-out';
        }
    });

    closeChat.addEventListener('click', () => {
        chatWidget.classList.remove('active');
        chatbotBtn.style.animation = 'jump 2s infinite ease-in-out';
    });

    const systemContext = `You are the friendly, professional AI Assistant for Uzair Abdullah's portfolio website.
Uzair Abdullah is a Web & Software Developer based in Multan, Pakistan.
- Education: Bachelors of Software Engineering at Emerson University Multan (2024-Present).
- Technical Skills: HTML5, CSS3, JavaScript (ES6+), React, Python, Java, Databases (MySQL), Git & Version Control.
- Experience: Web Developer Intern at Apexiums Technologies & Developers Hub Technologies (MERN Stack); Machine Learning Intern at AREC Technologies; AI Workshop at Digitech Offerings.
- Featured Projects: Marhaba Atta Chakki (E-commerce Web App), School Management System, Teacher-Student-Admin Portal.
- Contact Details: Email (uzair.abdullah1133@gmail.com), WhatsApp (+92 314 0408651), LinkedIn (abdullah-malik-61b063353), GitHub (uzairabdullah1133-oss).

Be helpful, polite, concise, and answer questions accurately about Uzair and his work.`;

    async function fetchGeminiDirectly(userMessage) {
        const apiKey = 'AIzaSyClqRyhrdltklSMcqghGkrjmNSfg60_Y5M';
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`;
        const prompt = `${systemContext}\n\nUser question: ${userMessage}`;

        const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error?.message || `HTTP ${res.status}`);
        }

        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) throw new Error("No text returned from Gemini API");
        return text;
    }

    // Send Message Logic
    async function handleSendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        // 1. Add User Message
        addMessage(message, 'user');
        chatInput.value = '';

        // 2. Show Typing Indicator
        const typingId = showTypingIndicator();

        try {
            let replyText = null;

            // 3. Try Backend API first if server is available
            try {
                const serverEndpoint = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
                    ? '/api/chat'
                    : 'http://localhost:5000/api/chat';

                const response = await fetch(serverEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message: message })
                });

                if (response.ok) {
                    const data = await response.json();
                    if (data.reply) replyText = data.reply;
                }
            } catch (serverErr) {
                console.warn('Backend server connection failed, switching to direct Gemini API:', serverErr);
            }

            // 4. Fallback to direct Gemini API
            if (!replyText) {
                replyText = await fetchGeminiDirectly(message);
            }

            removeTypingIndicator(typingId);
            addMessage(replyText, 'bot');

        } catch (error) {
            console.error('Chat Error:', error);
            removeTypingIndicator(typingId);
            addMessage("Oops! Something went wrong while getting response. Please try again.", 'bot');
        }
    }

    sendMessage.addEventListener('click', handleSendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-message', sender);

        // Convert markdown-style bold and newlines for better AI formatting
        const formattedText = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');

        msgDiv.innerHTML = `<p>${formattedText}</p>`;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function showTypingIndicator() {
        const id = 'typing-' + Date.now();
        const typingDiv = document.createElement('div');
        typingDiv.id = id;
        typingDiv.classList.add('chat-message', 'bot', 'typing-indicator');
        typingDiv.innerHTML = `<p><span>.</span><span>.</span><span>.</span></p>`;
        chatBody.appendChild(typingDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
        return id;
    }

    function removeTypingIndicator(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }
}
