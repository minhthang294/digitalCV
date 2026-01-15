// --- Email Validation Functionality ---

// Email validation regex pattern
const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

// Get elements
const emailForm = document.getElementById('emailForm');
const emailInput = document.getElementById('emailInput');
const emailError = document.getElementById('emailError');
const emailFormSection = document.getElementById('email-form-section');
const mainContent = document.getElementById('main-content');

// Handle form submission
emailForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const email = emailInput.value.trim();
  
  // Clear previous error message
  emailError.style.display = 'none';
  emailError.textContent = '';
  
  // Validate email
  if (email === '') {
    emailError.textContent = 'Vui lòng nhập email của bạn!';
    emailError.style.display = 'block';
    return;
  }
  
  if (!emailRegex.test(email)) {
    emailError.textContent = 'Email không hợp lệ. Vui lòng kiểm tra lại!';
    emailError.style.display = 'block';
    return;
  }
  
  // Email is valid - show main content and hide form
  emailFormSection.classList.add('hide');
  mainContent.classList.remove('hide');
  
  // Store email in sessionStorage (optional - for later use)
  sessionStorage.setItem('userEmail', email);
});

// --- Job Info View More/Less Functionality ---
document.addEventListener('DOMContentLoaded', function() {
  const jobInfoItems = document.querySelectorAll('.job-info-item');

  jobInfoItems.forEach(item => {
    const viewMoreBtn = item.querySelector('.btn-view-more');
    const content = item.querySelector('.item-content');

    if (viewMoreBtn && content) {
      viewMoreBtn.addEventListener('click', function() {
        // Toggle the 'show-content' class on the content element
        content.classList.toggle('show-content');

        // Check if the content is now shown or hidden and update button text
        if (content.classList.contains('show-content')) {
          this.textContent = 'View Less';
        } else {
          this.textContent = 'View More';
        }
      });
    }
  });
});


// Make the certificate section responsive for images
document.addEventListener('DOMContentLoaded', function() {
  const certificateImages = document.querySelectorAll('#certificate .certificate-item img');
  
  certificateImages.forEach(img => {
    // Ensure images scale responsively
    img.style.maxWidth = '100%';
    img.style.height = 'auto';
  });
});

// Make project images responsive
document.addEventListener('DOMContentLoaded', function() {
  const projectImages = document.querySelectorAll('#projects .project-image img');
  
  projectImages.forEach(img => {
    // Ensure images maintain aspect ratio
    img.style.maxWidth = '100%';
    img.style.height = 'auto';
  });
});

// Footer icon sizing with percentage
document.addEventListener('DOMContentLoaded', function() {
  const socialLinks = document.querySelectorAll('.social-link');
  
  socialLinks.forEach(link => {
    // Icons are sized at 16px inside a 30-40px button for desktop
    // They will scale responsively with the button
    link.style.width = '16px';
    link.style.height = '16px';
  });
});

// Show alert if user tries to reload and wants to keep the session
window.addEventListener('beforeunload', function(e) {
  const email = sessionStorage.getItem('userEmail');
  if (email && mainContent.style.display !== 'none') {
    // Session storage will persist, but warn user
    e.preventDefault();
    return 'Bạn có chắc chắn muốn tải lại trang? Session sẽ được lưu lại.';
  }
});
