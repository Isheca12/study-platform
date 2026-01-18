// Make Join buttons turn green when clicked
document.querySelectorAll('.join-btn').forEach(button => {
    button.addEventListener('click', () => {
        button.classList.toggle('joined');
        if(button.classList.contains('joined')) {
            button.textContent = 'Joined';
        } else {
            button.textContent = 'Join';
        }
    });
});
