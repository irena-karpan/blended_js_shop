import { refs } from "./refs";


export function doActiveBtn() {
    const activeBtn = document.querySelector('.categories__btn');

        if (activeBtn) {
            activeBtn.classList.add('categories__btn--active');
        }
}

export function doActiveBtnAfterClick(event) {

     const activeBtn = document.querySelector('.categories__btn--active')
    
        if (activeBtn) {
            activeBtn.classList.remove('categories__btn--active');
        }
    
        event.target.classList.add('categories__btn--active');
        
}

export function notFoundToggle(data) {

    
            if (data.length === 0) {
                refs.notFoundDiv.classList.add('not-found--visible');
            } else {
                 refs.notFoundDiv.classList.remove('not-found--visible');
            }

  
}