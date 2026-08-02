import iziToast from "izitoast";
import { doActiveBtn, doActiveBtnAfterClick, notFoundToggle } from "./helpers";
import { fetchByCategory, fetchBySearch, fetchCategories, fetchProducts } from "./products-api";
import { refs } from "./refs";
import { clearProducts, renderCategories, renderProducts } from "./render-functions";


export async function getCategories() {
    
    try {
        
        const data = await fetchCategories();

        renderCategories(['All', ...data]);

        doActiveBtn();

    } catch (error) {
        console.log(error);
    }
} 


export async function getProducts() {
    
    try {
        
        const data = await fetchProducts();

        renderProducts(data.products);

    } catch (error) {
        console.log(error);
    }
}

export async function clickOnCategory(event) { 
    if (event.target.nodeName !== "BUTTON") {
        return
    }

    const category = event.target.textContent;

    doActiveBtnAfterClick(event);

    try {
        let data = null;

        if (category !== 'All') {
             data = await fetchByCategory(category);
        } else {
            data = await fetchProducts();

        }
        
        notFoundToggle(data.products);
        

        clearProducts();
        


        renderProducts(data.products);


    } catch(error) {
        console.log(error);
        
    }
}

export async function searchByQuery(event) {

    event.preventDefault()

    const query = event.target.elements.searchValue.value.trim();

    if (query === "") {
        iziToast.warning({
            message: 'Enter something word search!'
        })

        return
    }

    try {
        
        const data = await fetchBySearch(query);

        notFoundToggle(data.products);
        

        clearProducts();
        


        renderProducts(data.products);


    } catch (error) {
        console.log(error);
    }
    
}