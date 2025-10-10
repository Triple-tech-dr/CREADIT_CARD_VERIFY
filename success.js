// Success page functionality

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Get user data
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const extractedName = localStorage.getItem('extractedName') || userData.fullName || "John Doe";
    
    // Set user data
    document.getElementById('cardHolderName').textContent = extractedName;
    document.getElementById('userEmail').textContent = userData.email || "johndoe@example.com";
    
    // Generate random last four digits
    const lastFour = Math.floor(1000 + Math.random() * 9000);
    document.getElementById('lastFourDigits').textContent = lastFour;
    
    // Add event listeners
    document.getElementById('dashboardButton').addEventListener('click', goToDashboard);
    document.getElementById('printButton').addEventListener('click', printConfirmation);
    
    // Add confetti effect
    createConfetti();
});

function createConfetti() {
    const confettiContainer = document.querySelector('.success-animation');
    const colors = ['#4CAF50', '#2196F3', '#FFC107', '#E91E63', '#9C27B0'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.top = '50%';
        confetti.style.left = '50%';
        confetti.style.opacity = '0';
        
        confettiContainer.appendChild(confetti);
        
        // Animate confetti
        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 50;
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        
        const animation = confetti.animate([
            { transform: 'translate(0, 0)', opacity: 1 },
            { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 1000,
            delay: Math.random() * 500
        });
        
        animation.onfinish = () => confetti.remove();
    }
}

function goToDashboard() {
    alert('In a real application, this would take you to your account dashboard.');
}

function printConfirmation() {
    window.print();
}