export class CartPage{

    constructor(page){
        this.page = page;
        this.checkout = page.getByRole('button', {name : 'Checkout'});
    }

    async clickingOnCheckoutPage(){
        await this.checkout.click();
    }
}