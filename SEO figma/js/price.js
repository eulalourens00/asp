document.addEventListener('DOMContentLoaded', () => {
    const toggleBtns = document.querySelectorAll('.price-toggle-btn');

    toggleBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            toggleBtns.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
        });
    });
});