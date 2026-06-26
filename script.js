const notifyBtn = document.querySelector('.buttons button');
const buttonsContainer = document.querySelector('.buttons');
const successMessage = document.getElementById('success-message');

notifyBtn.addEventListener('click', function() {
    buttonsContainer.style.display = 'none';
    successMessage.style.display = 'block';
});