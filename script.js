// 1. DYNAMIC GREETING & DATE (Runs on Home Page)
function updateGreeting() {
    const greetingElement = document.getElementById('greeting-text');
    const dateElement = document.getElementById('current-date');

    // Only run this if the elements exist (index.html)
    if (greetingElement && dateElement) {
        const now = new Date();
        const hour = now.getHours();
        const dateString = now.toDateString(); // e.g., "Fri Jan 05 2026"

        let greeting = "Hello!";
        if (hour < 12) {
            greeting = "Good Morning!";
        } else if (hour < 18) {
            greeting = "Good Afternoon!";
        } else {
            greeting = "Good Evening!";
        }

        greetingElement.textContent = greeting;
        dateElement.textContent = `Today is: ${dateString}`;
    }
}

// 2. SHOPPING CART (Simple counter)
// We use localStorage so the count stays when you switch pages
let cartCount = localStorage.getItem('cartCount') ? parseInt(localStorage.getItem('cartCount')) : 0;

// Update the display immediately when page loads
document.getElementById('cart-count').textContent = `Cart: ${cartCount}`;

function addToCart() {
    cartCount++;
    // Save to browser memory
    localStorage.setItem('cartCount', cartCount); 
    // Update the text
    document.getElementById('cart-count').textContent = `Cart: ${cartCount}`;
    alert("Item added to cart!");
}

// 3. THEME TOGGLE (Dark Mode)
const themeBtn = document.getElementById('theme-toggle');
// Check if user previously chose dark mode
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeBtn.textContent = "☀️ Mode";
}

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Save preference and change button icon
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeBtn.textContent = "☀️ Mode";
    } else {
        localStorage.setItem('theme', 'light');
        themeBtn.textContent = "🌙 Mode";
    }
});

// 4. FORM VALIDATION (Contact Page)
function validateForm(event) {
    event.preventDefault(); // Stop form from actually submitting for this demo
    
    const email = document.getElementById('email').value;
    const errorMsg = document.getElementById('error-msg');
    
    // Check if email contains '@'
    if (!email.includes('@')) {
        errorMsg.textContent = "Please enter a valid email address containing '@'.";
        return false;
    }
    
    // Check if fields are empty
    if (email === "" || document.getElementById('name').value === "") {
        errorMsg.textContent = "All fields are required.";
        return false;
    }

    // Success
    errorMsg.style.color = "green";
    errorMsg.textContent = "Message sent successfully!";
    // Reset form
    document.getElementById('contactForm').reset();
    return true;
}

// Run the greeting function when page loads
document.addEventListener('DOMContentLoaded', updateGreeting);
