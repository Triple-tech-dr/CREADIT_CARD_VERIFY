// Face Recognition functionality
let faceUploaded = false;
let recognitionInProgress = false;
let progressInterval;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Face recognition page loaded');
    
    // Set up file upload handler
    setupFaceUpload();
    
    // Add event listeners
    document.getElementById('startVerification').addEventListener('click', startFaceRecognition);
    document.getElementById('backButton').addEventListener('click', previousStep);
    document.getElementById('continueToSuccess').addEventListener('click', nextStep);
    document.getElementById('changeFaceImage').addEventListener('click', function() {
        document.getElementById('faceFile').click();
    });
});

function setupFaceUpload() {
    const fileInput = document.getElementById('faceFile');
    const placeholder = document.getElementById('facePlaceholder');
    const preview = document.getElementById('facePreview');
    const previewImg = document.getElementById('facePreviewImg');
    const startButton = document.getElementById('startVerification');
    const matchResult = document.getElementById('matchResult');
    
    console.log('Setting up face upload...');
    
    // Make placeholder clickable
    placeholder.addEventListener('click', function() {
        console.log('Placeholder clicked');
        fileInput.click();
    });
    
    // Handle file selection
    fileInput.addEventListener('change', function(e) {
        console.log('File selected:', this.files);
        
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
                console.log('File loaded successfully');
                // Show preview
                placeholder.style.display = 'none';
                preview.style.display = 'block';
                previewImg.src = e.target.result;
                
                // Mark as uploaded
                faceUploaded = true;
                
                // Enable start verification button
                startButton.disabled = false;
                
                // Update checklist
                document.getElementById('checkFaceUpload').innerHTML = '<i class="fas fa-check-circle" style="color: #4CAF50;"></i><span style="color: #4CAF50; font-weight: 600;">Selfie uploaded</span>';
                
                // Update status message
                document.getElementById('statusMessage').textContent = 'Ready to start verification';
                matchResult.innerHTML = '<i class="fas fa-check-circle"></i> Selfie uploaded successfully. Click "Start Face Verification" to begin.';
                matchResult.style.background = '#E8F5E8';
                matchResult.style.color = '#2E7D32';
            };
            
            reader.onerror = function(e) {
                console.error('Error reading file:', e);
                alert('Error reading the file. Please try again.');
            };
            
            reader.readAsDataURL(file);
        } else {
            console.log('No file selected');
        }
    });
}

function startFaceRecognition() {
    console.log('Starting face recognition...');
    
    if (!faceUploaded) {
        alert('Please upload your selfie first.');
        return;
    }
    
    if (recognitionInProgress) {
        console.log('Recognition already in progress');
        return;
    }
    
    recognitionInProgress = true;
    const startButton = document.getElementById('startVerification');
    const statusMessage = document.getElementById('statusMessage');
    const progressFill = document.getElementById('verificationProgress');
    const progressText = document.getElementById('progressText');
    const matchResult = document.getElementById('matchResult');
    const continueButton = document.getElementById('continueToSuccess');
    
    // Reset progress
    progressFill.style.width = '0%';
    progressText.textContent = '0%';
    
    // Update UI
    startButton.disabled = true;
    startButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying...';
    statusMessage.textContent = 'Initializing face detection...';
    matchResult.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Initializing face detection...';
    matchResult.style.background = '#E3F2FD';
    matchResult.style.color = '#1565C0';
    
    console.log('Starting verification process...');
    
    // Simulate camera initialization with delay
    setTimeout(() => {
        statusMessage.textContent = 'Analyzing facial features...';
        matchResult.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Analyzing facial features...';
        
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
                matchResult.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Comparing with ID photo...';
            } else if (progress >= 70 && progress < 90) {
                statusMessage.textContent = 'Finalizing verification...';
                document.getElementById('checkFaceMatch').innerHTML = '<i class="fas fa-check-circle" style="color: #4CAF50;"></i><span style="color: #4CAF50; font-weight: 600;">Match with ID photo confirmed</span>';
            }
            
            if (progress >= 100) {
                clearInterval(progressInterval);
                completeFaceVerification();
            }
        }, 100);
    }, 1500);
}

function completeFaceVerification() {
    console.log('Face verification completed');
    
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
    
    recognitionInProgress = false;
    console.log('Face verification process finished');
}

function previousStep() {
    console.log('Going back to ID verification');
    
    if (progressInterval) {
        clearInterval(progressInterval);
    }
    
    // Reset any in-progress states
    recognitionInProgress = false;
    
    window.location.href = 'id-verification.html';
}

function nextStep() {
    console.log('Proceeding to success page');
    
    if (!faceUploaded) {
        alert('Please complete face verification first.');
        return;
    }
    
    window.location.href = 'success.html';
}
