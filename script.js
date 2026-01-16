// Calculator functionality with error handling
document.getElementById('calculate-btn').addEventListener('click', function() {
    const cgpaInput = document.getElementById('cgpa');
    const cgpa = parseFloat(cgpaInput.value);
    const resultDiv = document.getElementById('result');
    const errorDiv = document.getElementById('error');

    // Hide previous results/errors
    resultDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');

    if (isNaN(cgpa) || cgpa < 0 || cgpa > 10 || cgpaInput.value.trim() === '') {
        errorDiv.classList.remove('hidden');
    } else {
        const percentage = (cgpa - 0.5) * 10;
        document.getElementById('percentage-value').textContent = percentage.toFixed(2) + '%';
        resultDiv.classList.remove('hidden');
    }
});

// Contact form (basic - replace with backend if needed)
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! We will respond soon.');
    this.reset();
});