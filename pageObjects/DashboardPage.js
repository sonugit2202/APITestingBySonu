export class DashboardPage{

    constructor(page){
        this.page = page;
        this.products = page.locator(".card-body");
        this.productText = page.locator(".card-body b");
        this.cart = page.locator("button[routerlink='/dashboard/cart']");

    }




    async searchProduct(SeachProduct){

         const count = await this.products.count();
         for(let i = 0 ; i< count; i++ ){
            if(await this.products.nth(i).locator('b').textContent() ===  SeachProduct){
                await this.products.nth(i).locator("//button[text()=' Add To Cart']").click();
                break;
            }
        }
    }

    async navigateToCartButton(){
        await this.cart.click();
    }



}

