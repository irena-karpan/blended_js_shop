//Логіка сторінки Home

import {
  clickOnCategory,
  getCategories,
  getProducts,
  searchByQuery,
} from './js/handlers';
import { refs } from './js/refs';

getCategories();

getProducts();

refs.categoryList.addEventListener('click', clickOnCategory);

refs.form.addEventListener('submit', searchByQuery);
