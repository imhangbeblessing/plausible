const toggle = document.getElementById('billing-toggle');
const amountSpan = document.getElementById('starter-price');
const breakdown = document.getElementById('starter-breakdown');

toggle.addEventListener('change', function() {
    if (this.checked) {
        amountSpan.textContent = amountSpan.dataset.yearly;
        amountSpan.nextElementSibling.textContent = '/year';
        breakdown.textContent = '$9 $7.50 /month'; // Matching image 539a7651-9b9f-4b2a-b224-c52492bf22ce
    } else {
        amountSpan.textContent = amountSpan.dataset.monthly;
        amountSpan.nextElementSibling.textContent = '/month';
        breakdown.textContent = '';
    }
});