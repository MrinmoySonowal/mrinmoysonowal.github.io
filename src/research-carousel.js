const carousel = document.querySelector('.research-carousel');

if (carousel) {
    const figures = [...carousel.querySelectorAll('.research-figure')];
    const controls = carousel.querySelector('.research-controls');
    const count = carousel.querySelector('.research-count');
    let current = 0;

    function showFigure(index, animate = false) {
        current = (index + figures.length) % figures.length;
        figures.forEach((figure, i) => {
            figure.hidden = i !== current;
            figure.classList.remove('is-entering');
        });
        if (animate) figures[current].classList.add('is-entering');
        count.textContent = `Figure ${current + 1} of ${figures.length}`;
    }

    if (figures.length > 1) {
        showFigure(0);
        controls.hidden = false;
        carousel.querySelector('.research-prev').addEventListener('click', () => showFigure(current - 1, true));
        carousel.querySelector('.research-next').addEventListener('click', () => showFigure(current + 1, true));
    }
}
