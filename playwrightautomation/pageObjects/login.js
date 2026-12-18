class loginPage
{
    constructor(page)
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

    async login()
    {
    await this.userName.fill("joshikamal626@gmail.com")
    await this.password.fill("Punj@bdogy1")
    await this.loginBtn.click()
  
    }
}

module.exports={loginPage}