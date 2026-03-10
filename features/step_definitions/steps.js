import { Given, When, Then } from "@cucumber/cucumber";
import { POManager } from "../../pageObjects/POManager.js";
import { chromium } from "@playwright/test";

Given('login to Ecommerece application with valid {string} and {string}', async function (username, password){  
        
    this.browser = await chromium.launch();
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.poManager = new POManager(this.page);
      //Things derived from login page
      const loginPage = this.poManager.getLoginPage();
      await loginPage.goto();
      await loginPage.doLogin(username, password)

});

     When('Add {string} added to cart', async function (productName) {
        this.dashboardPage = this.poManager.getDashBoardPage();
         await this.dashboardPage.searchProduct(productName);
         await this.dashboardPage.navigateToCartButton();

         });

 
     Then('enter validate details and place the order', async function () {
            this.cartPage = this.poManager.getCartPage()
             await this.cartPage.clickingOnCheckoutPage();        

            this.shippinginfo = this.poManager.getShippingInfoPage();
            await this.shippinginfo.selectCountry("India");
            await this.shippinginfo.clickPlaceOrder();
         });
    

