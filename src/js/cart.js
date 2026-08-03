import { fetchProductById } from './products-api';
import { refs } from './refs';

import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const CART_STORAGE_KEY = 'cart-products-ids';

const productsListContainer =
  document.querySelector('.cart-list') || refs.productList;

initCartPage();

async function initCartPage() {
  const savedIds = localStorage.getItem(CART_STORAGE_KEY);

  if (!savedIds || JSON.parse(savedIds).length === 0) {
    renderEmptyCart();
    updateCartSummary(0, 0);
    return;
  }

  const productIds = JSON.parse(savedIds);

  try {
    const arrayOfPromises = productIds.map(id => fetchProductById(id));
    const productsData = await Promise.all(arrayOfPromises);

    console.log('Данні продуктів від сервера:', productsData);

    renderCartList(productsData);

    const totalItems = productsData.length;
    const totalPrice = productsData.reduce(
      (sum, product) => sum + (product.price || 0),
      0
    );

    updateCartSummary(totalItems, totalPrice);
  } catch (error) {
    console.error('Помилка завантаження кошика:', error);
    iziToast.error({ title: 'Error', message: 'Failed to load cart items.' });
  }
}

function renderCartList(products) {
  const markup = products
    .map(({ id, title, price, thumbnail, category }) => {
      return `
      <li class="gallery-item" data-id="${id}" style="list-style: none; margin-bottom: 20px; display: flex; gap: 20px; align-items: center; border: 1px solid #cfcfcf; padding: 10px; border-radius: 8px; background-color: #ffffff;">
        <div class="card-thumb" style="width: 100px; height: 100px; overflow: hidden;">
          <img src="${thumbnail}" alt="${title}" class="gallery-image" style="width: 100%; height: 100%; object-fit: cover;" />
        </div>
        <div class="info">
          <h3 style="margin: 0 0 8px 0; font-family: sans-serif;">${title}</h3>
          <p style="margin: 0 0 4px 0; color: #808080;">Category: ${category}</p>
          <p style="margin: 0; font-weight: bold;">Price: $${price}</p>
        </div>
      </li>
    `;
    })
    .join('');

  if (productsListContainer) {
    productsListContainer.innerHTML = markup;
  }
}

function renderEmptyCart() {
  if (productsListContainer) {
    productsListContainer.innerHTML =
      '<p class="empty-message">Your cart is empty.</p>';
  }
  const checkoutBtn =
    document.querySelector('.order-summary-btn') ||
    document.querySelector('.cart-summary_btn');
  if (checkoutBtn) checkoutBtn.disabled = true;
}

function updateCartSummary(itemsCount, totalPrice) {
  let sidebar =
    document.querySelector('.sidebar') || document.querySelector('aside');

  if (!sidebar) {
    const mainContainer =
      document.querySelector('.product-page') ||
      document.querySelector('.container');
    if (mainContainer) {
      mainContainer.insertAdjacentHTML(
        'beforeend',
        `<aside class="sidebar"></aside>`
      );
      sidebar = document.querySelector('.sidebar');
    }
  }

  if (sidebar) {
    sidebar.innerHTML = `
      <div class="order-summary">
        <h2>Order Summary</h2>
        <p>Items: <span class="quantity" style="float: right; font-weight: bold;">${itemsCount} pcs</span></p>
        <p>Total: <span class="total-price" style="float: right; font-weight: bold;">$${totalPrice.toFixed(2)}</span></p>
        <p>Shipping: <span style="float: right; font-weight: bold;">Free</span></p>
        <p class="promo-text" style="text-align: center; font-size: 14px; color: #808080; margin: 15px 0;">Apply promo code at checkout</p>
        <button type="button" class="order-summary-btn" style="width: 100%; height: 40px; background-color: #ff6b08; color: white; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">BUY PRODUCTS</button>
      </div>
    `;

    const btn = sidebar.querySelector('.order-summary-btn');
    if (btn) {
      btn.addEventListener('click', handleCheckout);
    }
  }

  const headerCartIcon =
    document.querySelector('.header-nav-link span') ||
    document.querySelector('.cart-count');

  if (headerCartIcon) {
    headerCartIcon.textContent = itemsCount;
  }

  const headerCartSpan =
    document.querySelector('a[href*="cart.html"] span') ||
    document.querySelector('a[href*="cart"] span');

  if (headerCartSpan) {
    headerCartSpan.textContent = itemsCount;
  }
}

function handleCheckout() {
  iziToast.success({
    title: 'Success',
    message: '✅ Thank you for your purchase! Order created successfully.',
    position: 'topRight',
    backgroundColor: '#59a16d',
    titleColor: '#ffffff',
    messageColor: '#ffffff',
  });

  localStorage.removeItem(CART_STORAGE_KEY);
  renderEmptyCart();
  updateCartSummary(0, 0);
}
