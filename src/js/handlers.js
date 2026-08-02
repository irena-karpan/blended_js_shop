import { doActiveBtn } from "./helpers";
import { fetchCategories, fetchProducts } from "./products-api";
import { renderCategories, renderProducts } from "./render-functions";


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