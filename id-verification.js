// ID Verification functionality
let frontUploaded = false;
let backUploaded = false;
let extractedName = "";

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Get user data from previous page
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    document.getElementById('providedName').textContent = userData.fullName || "Not provided";
    document.getElementById('previewCardHolder').textContent = userData.fullName || "Your Name";
    
    // Set up file upload handlers
    setupFileUpload('frontFile', 'frontPlaceholder', 'frontPreview', 'frontPreviewImg', 'front');
    setupFileUpload('backFile', 'backPlaceholder', 'backPreview', 'backPreviewImg', 'back');
    
    // Add event listeners
    document.getElementById('backButton').addEventListener('click', previousStep);
    document.getElementById('continueToFace').addEventListener('click', nextStep);
    
    // Generate random last four digits
    const lastFour = Math.floor(1000 + Math.random() * 9000);
    document.getElementById('previewLastFour').textContent = lastFour;
});

function setupFileUpload(fileInputId, placeholderId, previewId, previewImgId, side) {
    const fileInput = document.getElementById(fileInputId);
    const placeholder = document.getElementById(placeholderId);
    const preview = document.getElementById(previewId);
    const previewImg = document.getElementById(previewImgId);
    
    // Make placeholder clickable
    placeholder.addEventListener('click', function() {
        fileInput.click();
    });
    
    // Handle file selection
    fileInput.addEventListener('change', function(e) {
        if (this.files && this.files[0]) {
            const file = this.files[0];
            
            // Validate file type
            if (!file.type.match('image.*')) {
                alert('Please select an image file (JPG, PNG)');
                return;
            }
            
            // Validate file size (5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                return;
            }
            
            const reader = new FileReader();
            
            reader.onload = function(e) {
                // Show preview
                placeholder.style.display = 'none';
                preview.style.display = 'block';
                previewImg.src = e.target.result;
                
                // Mark as uploaded
                if (side === 'front') {
                    frontUploaded = true;
                    
                    // Simulate OCR name extraction
                    setTimeout(() => {
                        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
                        extractedName = userData.fullName || "John Doe";
                        document.getElementById('extractedName').textContent = extractedName;
                        document.getElementById('previewCardHolder').textContent = extractedName;
                        checkNameMatch();
                    }, 1000);
                } else {
                    backUploaded = true;
                }
                
                // Update checklist
                const checklistItem = document.getElementById(`check${side.charAt(0).toUpperCase() + side.slice(1)}`);
                checklistItem.innerHTML = '<i class="fas fa-check-circle" style="color: #4CAF50;"></i><span style="color: #4CAF50; font-weight: 600;">' + checklistItem.textContent + '</span>';
                
                // Enable continue button if both sides are uploaded
                if (frontUploaded && backUploaded) {
                    document.getElementById('continueToFace').disabled = false;
                }
            };
            
            reader.readAsDataURL(file);
        }
    });
}

function checkNameMatch() {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const providedName = userData.fullName;
    const matchStatus = document.getElementById('nameMatchStatus');
    const checklistItem = document.getElementById('checkName');
    
    if (providedName && extractedName) {
        // Simple name matching (in real app, use more sophisticated matching)
        const normalizedProvided = providedName.toLowerCase().trim();
        const normalizedExtracted = extractedName.toLowerCase().trim();
        
        // Simulate matching process
        setTimeout(() => {
            if (normalizedProvided === normalizedExtracted) {
                matchStatus.innerHTML = '<i class="fas fa-check"></i> Names matched successfully';
                matchStatus.style.background = '#E8F5E8';
                matchStatus.style.color = '#2E7D32';
                
                // Update checklist
                checklistItem.innerHTML = '<i class="fas fa-check-circle" style="color: #4CAF50;"></i><span style="color: #4CAF50; font-weight: 600;">Name verified</span>';
            } else {
                matchStatus.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Name mismatch detected';
                matchStatus.style.background = '#FFEBEE';
                matchStatus.style.color = '#C62828';
                
                // Update checklist
                checklistItem.innerHTML = '<i class="fas fa-exclamation-circle" style="color: #F44336;"></i><span style="color: #F44336; font-weight: 600;">Name verification failed</span>';
            }
        }, 1000);
    }
}

function previousStep() {
    window.location.href = 'index.html';
}

function nextStep() {
    if (frontUploaded && backUploaded) {
        // Save verification state and extracted name
        localStorage.setItem('idVerified', 'true');
        localStorage.setItem('extractedName', extractedName);
        window.location.href = 'face-recognition.html';
    } else {
        alert('Please upload both sides of your ID card before continuing.');
    }
}