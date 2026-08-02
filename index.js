import"./assets/styles-JE8YjOlG.js";import{a as o}from"./assets/vendor-N5iQpiFS.js";function l(){const t=document.querySelector(".categories__btn");t&&t.classList.add("categories__btn--active")}const _="https://dummyjson.com",a={categories:"/products/category-list",products:"/products"},r=12;o.defaults.baseURL=_;async function g(){return(await o.get(a.categories)).data}async function m(t=1){const{data:s}=await o.get(a.products,{params:{limit:r,skip:(t-1)*r}});return s}const n={categoryList:document.querySelector(".categories"),productList:document.querySelector(".products")};function y(t){const s=t.map(c=>`<li class="categories__item">
    <button class="categories__btn" type="button">${c}</button>
    </li>`).join("");n.categoryList.insertAdjacentHTML("beforeend",s)}function f(t){const s=t.map(({id:c,title:e,category:i,price:d,brand:u,thumbnail:p})=>`<li class="products__item" data-id="${c}">
    <img class="products__image" src="${p}" alt="${e}"/>
    <p class="products__title">${e}</p>
    <p class="products__brand"><span class="products__brand--bold">Brand:</span> ${u||"no brand"}</p>
    <p class="products__category">Category: ${i}</p>
    <p class="products__price">Price: ${d}$</p>
    </li>`).join("");n.productList.insertAdjacentHTML("beforeend",s)}async function b(){try{const t=await g();y(["All",...t]),l()}catch(t){console.log(t)}}async function L(){try{const t=await m();f(t.products)}catch(t){console.log(t)}}b();L();
//# sourceMappingURL=index.js.map
