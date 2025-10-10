// Face Recognition functionality
let faceUploaded = false;
let recognitionInProgress = false;
let progressInterval;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set up file upload handler
    setupFaceUpload();
    
    // Add event listeners
    document.getElementById('startVerification').addEventListener('click', startFaceRecognition);
    document.getElementById('backButton').addEventListener('click', previousStep);
    document.getElementById('continueToSuccess').addEventListener('click', nextStep);
});

function setupFaceUpload() {
    const fileInput = document.getElementById('faceFile');
    const placeholder = document.getElementById('facePlaceholder');
    const preview = document.getElementById('facePreview');
    const previewImg = document.getElementById('facePreviewImg');
    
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
                faceUploaded = true;
                
                // Update checklist
                document.getElementById('checkFaceUpload').innerHTML = '<i class="fas fa-check-circle" style="color: #4CAF50;"></i><span style="color: #4CAF50; font-weight: 600;">Selfie uploaded</span>';
            };
            
            reader.readAsDataURL(file);
        }
    });
}

function startFaceRecognition() {
    if (!faceUploaded) {
        alert('Please upload your selfie first.');
        return;
    }
    
    if (recognitionInProgress) return;
    
    recognitionInProgress = true;
    const startButton = document.getElementById('startVerification');
    const statusMessage = document.getElementById('statusMessage');
    const progressFill = document.getElementById('verificationProgress');
    const progressText = document.getElementById('progressText');
    const matchResult = document.getElementById('matchResult');
    const continueButton = document.getElementById('continueToSuccess');
    
    // Update UI
    startButton.disabled = true;
    startButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying...';
    statusMessage.textContent = 'Analyzing facial features...';
    matchResult.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Comparing with ID photo...';
    
    // Start progress simulation
    let progress = 0;
    progressInterval = setInterval(() => {
        progress += 2;
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${progress}%`;
        
        // Update status based on progress
        if (progress >= 20 && progress < 40) {
            statusMessage.textContent = 'Face detected. Analyzing features...';
            document.getElementById('checkFaceAnalysis').innerHTML = '<i class="fas fa-check-circle" style="color: #4CAF50;"></i><span style="color: #4CAF50; font-weight: 600;">Facial features analyzed</span>';
        } else if (progress >= 40 && progress < 70) {
            statusMessage.textContent = 'Comparing with ID document...';
        } else if (progress >= 70 && progress < 90) {
            statusMessage.textContent = 'Finalizing verification...';
            document.getElementById('checkFaceMatch').innerHTML = '<i class="fas fa-check-circle" style="color: #4CAF50;"></i><span style="color: #4CAF50; font-weight: 600;">Match with ID photo confirmed</span>';
        }
        
        if (progress >= 100) {
            clearInterval(progressInterval);
            completeFaceVerification();
        }
    }, 100);
}

function completeFaceVerification() {
    const statusMessage = document.getElementById('statusMessage');
    const matchResult = document.getElementById('matchResult');
    const continueButton = document.getElementById('continueToSuccess');
    const startButton = document.getElementById('startVerification');
    
    // Show success state
    statusMessage.textContent = 'Face verification successful!';
    matchResult.innerHTML = '<i class="fas fa-check-circle"></i> Face matches ID photo successfully';
    matchResult.style.background = '#E8F5E8';
    matchResult.style.color = '#2E7D32';
    
    // Enable continue button
    continueButton.disabled = false;
    
    // Update start button
    startButton.innerHTML = '<i class="fas fa-check"></i> Verification Complete';
    startButton.style.background = '#4CAF50';
    
    // Save verification state
    localStorage.setItem('faceVerified', 'true');
}

function previousStep() {
    if (progressInterval) {
        clearInterval(progressInterval);
    }
    window.location.href = 'id-verification.html';
}

function nextStep() {
    window.location.href = 'success.html';
}