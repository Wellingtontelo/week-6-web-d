// ==================== Click Counter Feature ====================
// Counts how many times the button is clicked
const clickBtn = document.getElementById('click-btn');
const clickCount = document.getElementById('click-count');
let counter = 0;

clickBtn.addEventListener('click', () => {
    counter++;
    clickCount.textContent = counter;
});

// ==================== Live Text Preview Feature ====================
// Shows real-time input in another element
const textInput = document.getElementById('text-input');
const textPreview = document.getElementById('text-preview');

textInput.addEventListener('input', () => {
    textPreview.textContent = textInput.value;
});

// ==================== Custom Form Validation ====================
const form = document.getElementById('signup-form');
const formMessage = document.getElementById('form-message');

form.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent default form submission

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const age = document.getElementById('age').value.trim();
    let messages = [];

    // Validate name
    if (name.length < 3) {
        messages.push('Name must be at least 3 characters long.');
    }

    // Validate email using simple regex
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        messages.push('Email must be valid.');
    }

    // Validate age
    if (!age || age < 18) {
        messages.push('Age must be 18 or older.');
    }

    // Show messages or success
    if (messages.length > 0) {
        formMessage.textContent = messages.join(' ');
        formMessage.style.color = 'red';
    } else {
        formMessage.textContent = `Form submitted successfully! Welcome, ${name}.`;
        formMessage.style.color = 'green';
        form.reset();
        textPreview.textContent = '';
        counter = 0;
        clickCount.textContent = counter;
    }
});