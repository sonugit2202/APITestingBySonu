import {test, expect} from '@playwright/test';
import testdata from '../utils/TestData.json';

import { POManager } from '../pageObjects/POManager';

for(const data of testdata){

test(`order flow with ${data.email}`, async({page})=>{

    const poManager = new POManager(page);
    //Things derived from login page
    const loginPage = poManager.getLoginPage();
    await loginPage.goto();
    await loginPage.doLogin(data.email, data.password)
    //wait for network call to be stable

    await page.waitForLoadState('networkidle');

    const dashboardPage = poManager.getDashBoardPage();
    await dashboardPage.searchProduct(data.searchProduct);
    await dashboardPage.navigateToCartButton();

    await page.waitForLoadState('networkidle');

    const cartPage = poManager.getCartPage()
    await cartPage.clickingOnCheckoutPage();        

    const shippinginfo = poManager.getShippingInfoPage();
    await shippinginfo.selectCountry(data.selectCountry);
    await shippinginfo.clickPlaceOrder();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
});
}