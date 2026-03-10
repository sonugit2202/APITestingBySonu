export class LoginPage{

    constructor(page){
        this.page = page;
        this.email = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.signInBtn = page.locator("#login");
    }

    async goto(){
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    }


    async doLogin(email, password){
        await this.email.fill(email);
        await this.password.fill(password);
        await this.signInBtn.click();
    }





}