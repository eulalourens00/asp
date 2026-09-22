document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.feedback-slide');
    const prevBtn = document.querySelector('.feedback-arrow-prev');
    const nextBtn = document.querySelector('.feedback-arrow-next');

    if (!slides.length || !prevBtn || !nextBtn) return;

    let currentIndex = 0;

    function showSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;

        slides.forEach((slide, i) => {
            slide.classList.toggle('is-active', i === index);
        });

        currentIndex = index;
    }

    prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));
});