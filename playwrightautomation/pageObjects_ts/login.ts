import { expect,Page, Locator } from "@playwright/test"

export class loginPage
{
    page:Page
    userName:Locator
    password:Locator
    loginBtn:Locator
    constructor(page:any)
    {
     this.page=page   
     this.userName= page.locator("#userEmail")
     this.password= page.locator("[type='password']")
     this.loginBtn = page.locator("#login")

    }

    async goTo()
    {
      await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    }

    async login(userName:string,password:string)
    {
    await this.userName.fill("joshikamal626@gmail.com")
    await this.password.fill("Punj@bdogy1")
    await this.loginBtn.click()
  
    }
}

