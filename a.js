// Toggle mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Handle car inquiry click
function openInquiry(carName) {
    alert(`Thank you for your interest in the ${carName}. Our sales executive will contact you shortly!`);
    window.location.href = '#contact';
}

// Handle contact form submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name && email && message) {
        alert(`Thank you, ${name}! Your inquiry has been successfully sent to Puneeth Automobiles.`);
        contactForm.reset();
    } else {
        alert('Please fill out all fields before submitting.');
    }
});