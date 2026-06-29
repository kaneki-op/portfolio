// --- CONFIGURATION ---
// Get a free Web3Forms Access Key from: https://web3forms.com/
// Simply enter your email address to receive your key, then paste it below.
const WEB3FORMS_ACCESS_KEY = "618f471e-c593-4f31-9c15-47aed98230b2";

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

    // Cache section positions to avoid layout thrashing (reading offsetTop / clientHeight on every scroll tick)
    let sectionPositions = [];

    function updateSectionPositions() {
        sectionPositions = Array.from(sections).map(section => {
            return {
                id: section.getAttribute('id'),
                top: section.offsetTop,
                height: section.clientHeight
            };
        });
    }

    // Initialize offsets
    updateSectionPositions();
    window.addEventListener('resize', updateSectionPositions);
    window.addEventListener('load', updateSectionPositions);

    let isScrolling = false;

    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                let current = '';

                // Determine which section is currently active based on scroll position
                sectionPositions.forEach(section => {
                    if (scrollY >= (section.top - 220)) {
                        current = section.id;
                    }
                });

                // Update nav active classes
                navItems.forEach(li => {
                    const a = li.querySelector('a');
                    if (!a) return;

                    li.classList.remove('active');
                    const href = a.getAttribute('href');
                    if (href === `#${current}`) {
                        li.classList.add('active');
                    }
                });

                isScrolling = false;
            });
            isScrolling = true;
        }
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

            // Helper to bind the copy-to-clipboard button
            const setupCopyEmailHandler = () => {
                const copyBtn = document.getElementById('copy-email-btn');
                if (copyBtn) {
                    copyBtn.addEventListener('click', () => {
                        navigator.clipboard.writeText('doingfun0.0@gmail.com').then(() => {
                            copyBtn.innerHTML = '<i class="fa-solid fa-check" style="color: #10b981;"></i>';
                            setTimeout(() => {
                                copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i>';
                            }, 2000);
                        }).catch(err => {
                            console.error('Failed to copy text: ', err);
                        });
                    });
                }
            };

            // Helper to restore the original HTML form
            const setupResetHandler = () => {
                const resetBtn = document.getElementById('reset-form-btn');
                if (resetBtn) {
                    resetBtn.addEventListener('click', () => {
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
                        setupForm(); // Rebind form events
                    });
                }
            };

            // Check if user has configured the Web3Forms access key
            if (typeof WEB3FORMS_ACCESS_KEY !== 'undefined' && WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE") {
                // Show sending/loading state in the chat bubble UI
                chatContainer.innerHTML = `
                    <div class="chat-success" style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                        <div class="bubble left">Sending message... <i class="fa-solid fa-circle-notch fa-spin" style="margin-left: 8px;"></i></div>
                    </div>
                `;

                // Perform AJAX POST request to Web3Forms API
                fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        access_key: WEB3FORMS_ACCESS_KEY,
                        name: name,
                        email: email,
                        message: message,
                        subject: `New Portfolio Message from ${name}`
                    })
                })
                    .then(async (response) => {
                        const json = await response.json();
                        if (response.status === 200) {
                            chatContainer.innerHTML = `
                            <div class="chat-success" style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                                <div class="bubble left">Hey ${name}! Thanks for reaching out.</div>
                                <div class="bubble left">Your message has been sent successfully directly to my inbox! 🚀</div>
                                <div class="bubble left">I'll get back to you at ${email} as soon as possible.</div>
                                <div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-end; margin-top: 10px; width: 100%;">
                                    <button id="reset-form-btn" class="cta-btn primary" style="cursor: pointer; border: none; font-family: inherit;">Send Another Message</button>
                                </div>
                            </div>
                        `;
                            setupResetHandler();
                        } else {
                            throw new Error(json.message || "Form submission failed.");
                        }
                    })
                    .catch((err) => {
                        console.error("Web3Forms Submission Error:", err);
                        chatContainer.innerHTML = `
                        <div class="chat-success" style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                            <div class="bubble left">Oops! The direct submission failed.</div>
                            <div class="bubble left">Error: ${err.message || "Network error"}</div>
                            <div class="bubble left" style="font-size: 0.9rem; line-height: 1.4;">
                                You can still copy my email and message me manually:
                                <div style="display: flex; gap: 10px; align-items: center; margin-top: 8px; background: rgba(0,0,0,0.25); padding: 8px 12px; border-radius: 12px; border: 1px solid var(--glass-border); width: fit-content;">
                                    <span id="fallback-email-text" style="font-weight: 600; color: var(--accent-blue);">doingfun0.0@gmail.com</span>
                                    <button id="copy-email-btn" type="button" style="background: transparent; border: none; color: var(--text-secondary); cursor: pointer; transition: color 0.3s; padding: 2px;" title="Copy to clipboard">
                                        <i class="fa-solid fa-copy"></i>
                                    </button>
                                </div>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-end; margin-top: 10px; width: 100%;">
                                <button id="reset-form-btn" class="cta-btn secondary" style="cursor: pointer; font-family: inherit; font-size: 0.85rem; padding: 8px 16px;">Go Back</button>
                            </div>
                        </div>
                    `;
                        setupCopyEmailHandler();
                        setupResetHandler();
                    });

            } else {
                // Default fallback: mailto (using native client) with copy clipboard support
                chatContainer.innerHTML = `
                    <div class="chat-success" style="display: flex; flex-direction: column; gap: 15px; text-align: left;">
                        <div class="bubble left">Hey ${name}! Thanks for reaching out.</div>
                        <div class="bubble left">I have prepared your message draft. Let's send it using your email app!</div>
                        <div class="bubble right">✉️ Send draft</div>
                        <div class="bubble left" style="font-size: 0.9rem; line-height: 1.4;">
                            If your email app didn't open, you can copy my email directly:
                            <div style="display: flex; gap: 10px; align-items: center; margin-top: 8px; background: rgba(0,0,0,0.25); padding: 8px 12px; border-radius: 12px; border: 1px solid var(--glass-border); width: fit-content;">
                                <span id="fallback-email-text" style="font-weight: 600; color: var(--accent-blue);">doingfun0.0@gmail.com</span>
                                <button id="copy-email-btn" type="button" style="background: transparent; border: none; color: var(--text-secondary); cursor: pointer; transition: color 0.3s; padding: 2px;" title="Copy to clipboard">
                                    <i class="fa-solid fa-copy"></i>
                                </button>
                            </div>
                        </div>
                        <div style="display: flex; flex-direction: column; gap: 10px; align-items: flex-end; margin-top: 10px; width: 100%;">
                            <button id="send-confirm-btn" class="cta-btn primary" style="border: none; cursor: pointer; font-family: inherit;">Open Email Client</button>
                            <button id="reset-form-btn" class="cta-btn secondary" style="cursor: pointer; font-family: inherit; font-size: 0.85rem; padding: 8px 16px;">Go Back</button>
                        </div>
                    </div>
                `;

                setupCopyEmailHandler();
                setupResetHandler();

                document.getElementById('send-confirm-btn').addEventListener('click', () => {
                    const mailtoUrl = `mailto:doingfun0.0@gmail.com?subject=Portfolio Connection from ${encodeURIComponent(name)}&body=Sender Name: ${encodeURIComponent(name)}%0D%0ASender Email: ${encodeURIComponent(email)}%0D%0AMessage:%0D%0A${encodeURIComponent(message)}`;
                    window.open(mailtoUrl, '_blank');
                });
            }
        });
    };

    setupForm();
});
