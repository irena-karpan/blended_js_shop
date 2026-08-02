import { refs } from "./refs";


export function renderCategories(data) {

    const markup = data.map(item => `<li class="categories__item">
    <button class="categories__btn" type="button">${item}</button>
    </li>`).join('');


    refs.categoryList.insertAdjacentHTML('beforeend', markup);
}


export function renderProducts(data) {
    
    const markup = data.map(({ id, title, category, price, brand, thumbnail }) => `<li class="products__item" data-id="${id}">
    <img class="products__image" src="${thumbnail}" alt="${title}"/>
    <p class="products__title">${title}</p>
    <p class="products__brand"><span class="products__brand--bold">Brand:</span> ${brand || 'no brand'}</p>
    <p class="products__category">Category: ${category}</p>
    <p class="products__price">Price: ${price}$</p>
    </li>`).join('');


    refs.productList.insertAdjacentHTML('beforeend', markup);
}

export function clearProducts() {
    refs.productList.innerHTML = '';
}