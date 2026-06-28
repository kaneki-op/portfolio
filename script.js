document.addEventListener('DOMContentLoaded', () => {
    // --- Scroll-Triggered Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Animates only once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => scrollObserver.observe(el));

    // --- Active Navigation Link Highlighting ---
    const sections = document.querySelectorAll('main.content, section');
    const navItems = document.querySelectorAll('.sidebar li');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 220)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(li => {
            li.classList.remove('active');
            const href = li.querySelector('a').getAttribute('href');
            if (href === `#${current}`) {
                li.classList.add('active');
            }
        });
    });

    // --- Mobile Tap Support for Certificates ---
    const certCards = document.querySelectorAll('.cert-card');
    certCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });

    // --- Contact Form Handling ---
    const setupForm = () => {
        const form = document.querySelector('.chat-container form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = form.querySelector('input[name="Name"]');
            const emailInput = form.querySelector('input[name="Email"]');
            const messageInput = form.querySelector('textarea[name="Message"]');

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();

            if (!name || !email || !message) {
                alert('Please fill out all fields.');
                return;
            }

            const chatContainer = document.querySelector('.chat-container');
            
            // Show premium success feedback message inside the container
            chatContainer.innerHTML = `
                <div class="chat-success" style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                    <div class="bubble left">Hey ${name}! Thanks for reaching out.</div>
                    <div class="bubble left">I have prepared your message draft. Let's send it using your email app!</div>
                    <div class="bubble right">✉️ Send draft</div>
                    <div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-end; margin-top: 10px;">
                        <button id="send-confirm-btn" class="cta-btn primary" style="border: none; cursor: pointer; font-family: inherit;">Open Email Client</button>
                        <button id="reset-form-btn" class="cta-btn secondary" style="cursor: pointer; font-family: inherit; font-size: 0.85rem; padding: 8px 16px;">Go Back</button>
                    </div>
                </div>
            `;

            document.getElementById('send-confirm-btn').addEventListener('click', () => {
                const mailtoUrl = `mailto:doingfun0.0@gmail.com?subject=Portfolio Connection from ${encodeURIComponent(name)}&body=Sender Name: ${encodeURIComponent(name)}%0D%0ASender Email: ${encodeURIComponent(email)}%0D%0AMessage:%0D%0A${encodeURIComponent(message)}`;
                window.open(mailtoUrl, '_blank');
            });

            document.getElementById('reset-form-btn').addEventListener('click', () => {
                // Restore form
                chatContainer.innerHTML = `
                    <form action="mailto:doingfun0.0@gmail.com" method="POST" enctype="text/plain" target="_blank">
                        <div class="bubble left">Hey, what’s your name?</div>
                        <div class="bubble right input">
                            <input type="text" name="Name" placeholder="Enter your name" required>
                        </div>
                        <div class="bubble left">Cool! What’s your email?</div>
                        <div class="bubble right input">
                            <input type="email" name="Email" placeholder="Enter your email" required>
                        </div>
                        <div class="bubble left">And your message?</div>
                        <div class="bubble right input">
                            <textarea name="Message" placeholder="Type your message..." required></textarea>
                        </div>
                        <div class="bubble right input">
                            <button type="submit">Send</button>
                        </div>
                    </form>
                `;
                setupForm(); // Rebind events
            });
        });
    };

    setupForm();
});
