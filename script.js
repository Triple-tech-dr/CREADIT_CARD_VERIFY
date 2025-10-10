// Navigation functions
document.addEventListener('DOMContentLoaded', function() {
    // Add event listener to continue button
    document.getElementById('continueToID').addEventListener('click', nextStep);
    
    // Format SSN input
    document.getElementById('ssn').addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 3 && value.length <= 5) {
            value = value.slice(0, 3) + '-' + value.slice(3);
        } else if (value.length > 5) {
            value = value.slice(0, 3) + '-' + value.slice(3, 5) + '-' + value.slice(5, 9);
        }
        
        e.target.value = value;
    });

    // Format phone number
    document.getElementById('phone').addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            value = '(' + value;
        }
        if (value.length > 4) {
            value = value.slice(0, 4) + ') ' + value.slice(4);
        }
        if (value.length > 9) {
            value = value.slice(0, 9) + '-' + value.slice(9, 13);
        }
        
        e.target.value = value;
    });
});

function nextStep() {
    // Validate form before proceeding
    const form = document.getElementById('personalInfoForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        ssn: document.getElementById('ssn').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value
    };
    
    // Save to localStorage for use on next pages
    localStorage.setItem('userData', JSON.stringify(formData));
    
    // Show loading state
    const button = document.getElementById('continueToID');
    const originalText = button.innerHTML;
    
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    button.disabled = true;
    
    // Navigate after short delay
    setTimeout(() => {
        window.location.href = 'id-verification.html';
    }, 1500);
}