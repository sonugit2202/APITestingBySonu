export class ShippingInfoPage{

    constructor(page){
        this.page = page;
        this.countrySelection = page.getByPlaceholder("Select Country");
        this.countryLocator = page.locator(".ta-results").locator("button");
        this.placeorder = page.locator('a:has-text("PLACE ORDER")');
    }

    async selectCountry(selectCountry){
        await this.countrySelection.pressSequentially("Ind", {delay: 300});
        const countryCount = await this.countryLocator.count();
        for (let i = 0 ; i < countryCount ; i++){
            if(await this.countryLocator.nth(i).textContent() === selectCountry){
                await this.countryLocator.nth(i).click();
                break;
            }
        }
    }

    async clickPlaceOrder(){
        await this.placeorder.click();
    }
}