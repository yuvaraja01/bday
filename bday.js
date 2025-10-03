document.addEventListener('DOMContentLoaded', function() {
    // Get elements from bdy1.html
    const nameInput = document.getElementById('nameInput');
    const nextButton = document.querySelector("button[onclick=\"window.location.href='bday2.html'\"]");
    
    // Check if we're on bdy1.html
    if (nameInput && nextButton) {
        // Override the default button behavior
        nextButton.onclick = function(event) {
            event.preventDefault(); // Prevent default navigation
            const name = nameInput.value.trim();
            
            if (name === '') {
                alert('Please enter your name to continue!');
                return;
            }
            
            // Store the name in localStorage
            localStorage.setItem('userName', name);
            
            // Show confirmation prompt
            if (confirm(`${name}, are you ready for your birthday surprise?`)) {
                window.location.href = 'bday2.html';
            }
        };
    }
    
    // Get elements for bdy2.html
    const surpriseText = document.getElementById('surpriseText');
    
    // Check if we're on bdy2.html
    if (surpriseText) {
        const name = localStorage.getItem('userName') || 'Friend';
        surpriseText.textContent = `Happy Birthday, ${name}! 🎉 Get ready for something special!`;
        
        // Trigger confetti effect
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
    
    // Get elements for bdy3.html
    const finalMessage = document.getElementById('finalMessage');
    
    // Check if we're on bdy3.html
    if (finalMessage) {
        const name = localStorage.getItem('userName') || 'Friend';
        finalMessage.textContent = `Dear ${name}, Wishing you a day filled with love, laughter, and unforgettable memories! 🎂`;
    }
});