import {test, expect} from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage';
import { DashboardPage } from '../pageObjects/DashboardPage';

const email = "sonuratish22@gmail.com";
const password ="Sonu@2202";
const SeachProduct = "ZARA COAT 3";
const selectCountry = " India";

test("01_do_Login_TC1", async({page})=>{

    //Things derived from login page
    const loginPage =new LoginPage(page);
    await loginPage.goto();
    await loginPage.doLogin(email, password)
    //wait for network call to be stable

    await page.waitForLoadState('networkidle');


    // const dashboardPage = new DashboardPage(page);
    // dashboardPage.searchProduct(productName);
    // dashboardPage.navigateToCart();

    //const productlists  = await page.locator(".card-body").allTextContents();
    const products = await page.locator(".card-body");
    let count = await page.locator(".card-body").count();
    console.log(count);


    for(let i = 0 ; i< count; i++ ){
        if(await products.nth(i).locator('b').textContent() ===  SeachProduct){
            await products.nth(i).locator("//button[text()=' Add To Cart']").click();
            break;
        }
    }

    await page.locator("button[routerlink='/dashboard/cart']").click();

    await page.waitForLoadState('networkidle');

   // await expect(page.getByText('ZARA COAT 3')).toHaveText(SeachProduct);
    //await page.locator('button:has-text("Checkout")').click();
   // await page.getByText('Checkout').click();

   await page.getByRole('button', {name : 'Checkout'}).click();

    //Shipping info page where need to select Country
    await page.getByPlaceholder("Select Country").pressSequentially("Ind", {delay: 300});
    const countryCount = await page.locator(".ta-results").locator("button").count();
    for (let i = 0 ; i< countryCount ; i++){
            if(await page.locator(".ta-results").locator("button").nth(i).textContent() === selectCountry){
                await page.locator(".ta-results").locator("button").nth(i).click();
                break;

            }
    }

    //clicking on place order
    page.locator('a:has-text("PLACE ORDER")').click();
    //await page.getByRole("button", {name : 'PLACE ORDER'}).click();

    await page.waitForLoadState('networkidle');

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");


    










    
    
    



   

})