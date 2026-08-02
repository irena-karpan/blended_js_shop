

export function doActiveBtn() {
    const activeBtn = document.querySelector('.categories__btn');

        if (activeBtn) {
            activeBtn.classList.add('categories__btn--active');
        }
}