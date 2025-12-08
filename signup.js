// Simple form validation and submit handler

document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // Basic validation
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const terms = document.getElementById('terms').checked;

    if (!name || !phone || !email || !password || !terms) {
        alert('Please fill all fields and agree to the terms.');
        return;
    }

    // Simulate account creation
    alert('Account created successfully!');
    // Optionally, redirect or clear form
    this.reset();
});
