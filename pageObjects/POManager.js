import { CartPage } from "./CartPage.js";
import { DashboardPage } from "./DashboardPage.js";
import { LoginPage } from "./LoginPage.js";
import { ShippingInfoPage } from "./ShippingInfoPage.js";

export class POManager{


    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.shippingInfoPage=  new ShippingInfoPage(this.page);
    }



    getLoginPage(){
        return  this.loginPage;    
    }

    getDashBoardPage(){
        return this.dashboardPage;
    }
    getCartPage(){
        return this.cartPage;
    }

    getShippingInfoPage(){
        return this.shippingInfoPage;
    }
}