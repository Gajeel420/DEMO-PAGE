/* ==========================================
   FORM HANDLING & VALIDATION
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  initializeContactForm();
});

function initializeContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', handleFormSubmit);

  // Add real-time validation feedback
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', validateField);
    input.addEventListener('focus', clearFieldError);
  });
}

function validateField(e) {
  const field = e.target;
  const value = field.value.trim();
  const fieldName = field.name;
  let isValid = true;
  let errorMessage = '';

  // Validation rules
  if (!value) {
    isValid = false;
    errorMessage = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
  } else {
    switch(fieldName) {
      case 'email':
        if (!isValidEmail(value)) {
          isValid = false;
          errorMessage = 'Please enter a valid email address';
        }
        break;
      case 'name':
        if (value.length < 2) {
          isValid = false;
          errorMessage = 'Name must be at least 2 characters';
        }
        break;
      case 'message':
        if (value.length < 10) {
          isValid = false;
          errorMessage = 'Message must be at least 10 characters';
        }
        break;
    }
  }

  // Update field state
  if (!isValid) {
    showFieldError(field, errorMessage);
  } else {
    clearFieldError({ target: field });
  }

  return isValid;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showFieldError(field, message) {
  field.classList.add('error');

  // Remove existing error message
  const existingError = field.parentElement.querySelector('.error-message');
  if (existingError) {
    existingError.remove();
  }

  // Add new error message
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;
  field.parentElement.appendChild(errorDiv);
}

function clearFieldError(e) {
  const field = e.target;
  field.classList.remove('error');

  const errorMessage = field.parentElement.querySelector('.error-message');
  if (errorMessage) {
    errorMessage.remove();
  }
}

function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const nameField = form.querySelector('[name="name"]');
  const emailField = form.querySelector('[name="email"]');
  const messageField = form.querySelector('[name="message"]');

  // Validate all fields
  const nameValid = validateField({ target: nameField });
  const emailValid = validateField({ target: emailField });
  const messageValid = validateField({ target: messageField });

  if (!nameValid || !emailValid || !messageValid) {
    return;
  }

  // Prepare form data
  const formData = {
    name: nameField.value.trim(),
    email: emailField.value.trim(),
    message: messageField.value.trim()
  };

  // Show success message
  showSuccessMessage(form);

  // Reset form
  form.reset();
  nameField.classList.remove('error');
  emailField.classList.remove('error');
  messageField.classList.remove('error');

  // In a real application, you would send this data to a server
  console.log('Form submitted:', formData);
}

function showSuccessMessage(form) {
  // Remove existing success message
  const existingSuccess = form.parentElement.querySelector('.success-message');
  if (existingSuccess) {
    existingSuccess.remove();
  }

  // Create and show success message
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message';
  successDiv.innerHTML = `
    <h3>Thank you!</h3>
    <p>Your message has been received. We'll get back to you soon!</p>
  `;

  form.parentElement.insertBefore(successDiv, form);

  // Remove success message after 5 seconds
  setTimeout(() => {
    successDiv.style.opacity = '0';
    successDiv.style.transition = 'opacity 300ms ease-in-out';
    setTimeout(() => successDiv.remove(), 300);
  }, 5000);
}

/* ========== ADD CSS FOR FORM FEEDBACK ========== */

const style = document.createElement('style');
style.textContent = `
  input.error,
  textarea.error {
    border-color: #A85A3A;
    background-color: rgba(168, 90, 58, 0.05);
  }

  .error-message {
    color: #A85A3A;
    font-size: 0.875rem;
    margin-top: 0.25rem;
    display: block;
  }

  .success-message {
    background-color: #7A9B6F;
    color: white;
    padding: 1.5rem;
    border-radius: 0.75rem;
    margin-bottom: 1.5rem;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }

  .success-message h3 {
    color: white;
    margin-bottom: 0.5rem;
  }

  .success-message p {
    color: rgba(255, 255, 255, 0.95);
    margin: 0;
  }
`;

document.head.appendChild(style);
