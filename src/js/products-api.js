import axios from 'axios';
import { BASE_URL, END_POINTS, LIMIT } from './constants';

axios.defaults.baseURL = BASE_URL;

export async function fetchCategories() {
  const response = await axios.get(END_POINTS.categories);

  return response.data;
}

export async function fetchProducts(page = 1) {
  const { data } = await axios.get(END_POINTS.products, {
    params: {
      limit: LIMIT,
      skip: (page - 1) * LIMIT,
    },
  });

  return data;
}

export async function fetchByCategory(category) {
  const { data } = await axios.get(
    `${END_POINTS.productsByCategory}/${category}`
  );
  return data;
}

export async function fetchBySearch(searchQuery) {
  const { data } = await axios.get(
    `${END_POINTS.productsBySearch}?q=${searchQuery}`
  );

  return data;
}

export async function fetchProductById(id) {
  const { data } = await axios.get(`${END_POINTS.products}/${id}`);
  return data;
}
