// Document Elements
const actionButton = document.getElementById('actionBtn');
const contactForm = document.getElementById('contactForm');
const contactButton = document.getElementById('contactBtn');
const contactMessage = document.getElementById('contactMessage');

// Add Click Action Interactivity
actionButton.addEventListener('click', function() {
    
    // 1. Instantly change UI text to provide operational feedback
    actionButton.textContent = "Processing...";
    actionButton.style.backgroundColor = "#6c757d";
    actionButton.disabled = true;

    // 2. Simulate a network delay (e.g., 1.5 seconds) then show success
    setTimeout(() => {
        actionButton.textContent = "Success! Done";
        actionButton.style.backgroundColor = "#28a745"; // Success Green
        actionButton.disabled = false;
    }, 1500);
});

// Contact Form UX
contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
        showContactMessage('Please complete all fields before sending.', false);
        return;
    }

    contactButton.textContent = 'Sending...';
    contactButton.disabled = true;
    contactMessage.classList.remove('show');

    setTimeout(() => {
        showContactMessage('Thank you, ' + name + '! Your message has been sent. We will reply soon.', true);
        contactButton.textContent = 'Send Message';
        contactButton.disabled = false;
        contactForm.reset();
    }, 1400);
});

function showContactMessage(text, success) {
    contactMessage.textContent = text;
    contactMessage.style.color = success ? '#155724' : '#8a1f11';
    contactMessage.style.background = success ? 'rgba(40, 167, 69, 0.1)' : 'rgba(245, 105, 108, 0.1)';
    contactMessage.style.borderColor = success ? 'rgba(40, 167, 69, 0.2)' : 'rgba(245, 105, 108, 0.2)';
    contactMessage.classList.add('show');
}
