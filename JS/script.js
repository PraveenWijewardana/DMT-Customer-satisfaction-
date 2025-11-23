// Star Rating Functionality
function initStarRating(elementId, inputId) {
    const ratingContainer = document.getElementById(elementId);
    const stars = ratingContainer.querySelectorAll('.star');
    const hiddenInput = document.getElementById(inputId);

    stars.forEach(star => {
        star.addEventListener('click', () => {
            const value = star.getAttribute('data-value');
            hiddenInput.value = value;

            stars.forEach(s => {
                if (s.getAttribute('data-value') <= value) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });

        star.addEventListener('mouseover', () => {
            const value = star.getAttribute('data-value');
            stars.forEach(s => {
                if (s.getAttribute('data-value') <= value) {
                    s.style.color = '#fbbc04';
                } else {
                    s.style.color = '#dadce0';
                }
            });
        });
    });

    ratingContainer.addEventListener('mouseleave', () => {
        const value = hiddenInput.value;
        stars.forEach(s => {
            if (s.getAttribute('data-value') <= value) {
                s.classList.add('active');
            } else {
                s.classList.remove('active');
            }
        });
    });
}

// Initialize star ratings
document.addEventListener('DOMContentLoaded', () => {
    initStarRating('qualityRating', 'quality_rating');
    initStarRating('supportRating', 'support_rating');

    // Form Submission Handler
    const form = document.getElementById('satisfactionForm');
    const successMessage = document.getElementById('successMessage');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate star ratings
        const qualityRating = document.getElementById('quality_rating').value;
        const supportRating = document.getElementById('support_rating').value;

        if (qualityRating === '0' || supportRating === '0') {
            alert('Please rate both Quality and Customer Support');
            return;
        }

        // Collect form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Get all checkbox values
        const aspects = Array.from(document.querySelectorAll('input[name="aspects"]:checked'))
            .map(cb => cb.value);
        data.aspects = aspects;

        // Log data (in production, you would send this to a server)
        console.log('Form Data Submitted:', data);

        // Store data in sessionStorage to prevent loss if user goes back
        sessionStorage.setItem('satisfactionFormData', JSON.stringify(data));

        // Show success message
        successMessage.style.display = 'flex';

        // Reset form
        form.reset();
        document.querySelectorAll('.star').forEach(star => star.classList.remove('active'));
        document.getElementById('quality_rating').value = '0';
        document.getElementById('support_rating').value = '0';

        // Redirect to thank you page after 1.5 seconds
        setTimeout(() => {
            window.location.href = 'thanks.html';
        }, 1500);
    });

    // Auto-save functionality (optional - saves to localStorage)
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('change', () => {
            const formDataToSave = new FormData(form);
            const savedData = Object.fromEntries(formDataToSave);
            localStorage.setItem('satisfactionFormData', JSON.stringify(savedData));
        });
    });

    // Load saved data if exists
    const savedData = localStorage.getItem('satisfactionFormData');
    if (savedData) {
        const data = JSON.parse(savedData);
        Object.keys(data).forEach(key => {
            const input = document.querySelector(`[name="${key}"]`);
            if (input) {
                if (input.type === 'checkbox') {
                    input.checked = Array.isArray(data[key]) && data[key].includes(input.value);
                } else if (input.type === 'radio') {
                    input.checked = input.value === data[key];
                } else {
                    input.value = data[key];
                }
            }
        });
    }
});
