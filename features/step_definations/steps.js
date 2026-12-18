//Cucumber steps file

const { When, Then, Given } = require('@cucumber/cucumber')
const { test, expect, chromium } = require('@playwright/test')

Given('login in ecommerce application with {string} and {string}', { timeout: 60 * 1000 }, async function (username, password) {


   const loginPage = this.POmanager.getLogin()
   await loginPage.goTo()
   await loginPage.login(username, password)
});

When('add {string} in the cart', { timeout: 10 * 1000 }, async function (productName) {
   this.DashBoard = this.POmanager.dashboard()
   await this.DashBoard.addToCart(productName)
   await this.DashBoard.navigateToCart()
});


Then('{string} is prsent in the cart', async function (string) {
   await this.DashBoard.checkZara(expect)
});


When('enter valid details with {string} and place the order', { timeout: 10 * 1000 }, async function (username) {

   const checkOut = this.POmanager.checkOut()
   await checkOut.payment(expect, username)
});




Then('check the order present in the order history page', async function () {
   const validOrderId = this.POmanager.validOrderId(this.page)
   await validOrderId.orderId(expect)
});


//ecommerror.feature steps

Given('to login in ecommerce website with {string} and {string}', async function (userEmail, userPassword) {


   await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/")//in page we go to the mentioned url 

   this.userName = this.page.locator("#username")
   this.password = this.page.locator("[name='password']")
   this.signInBtn = this.page.locator("#signInBtn")

   await this.userName.fill(userEmail)// locate to the username editbox and fill rahulshettyacademy in that
   await this.password.fill(userPassword)// locate to the password editbox and fill Learning@830$3mK2 in that
   await this.signInBtn.click()// click on signin button
});



Then('checking whether incorrect username\\/password is displayed or not', async function () {

   const error = await this.page.locator("[style*='block']").textContent()// this gives Incorrect username/Password
   console.log(error)//to display the error message when we type incorrect name and password
   expect(error).toContain("Incorrect")// whether the error conatin Incorrect word or not,if we type incoreection like that it will give error
   this.userName.fill("rahulshettyacademy")// now we are filling the correct user name 
   this.signInBtn.click()// clicking on sigin button
});


//event.feature steps
Given('login the {string} and {string}',async function (username, password) {

    await this.page.goto("https://eventhub.rahulshettyacademy.com")
    await this.page.getByPlaceholder("you@email.com").fill(username)
    await this.page.getByLabel("Password").fill(password)
    await this.page.getByRole("button",{name:"Sign In"}).click()
});

Then('count the no of cards',async function()
{
   const cards=this.page.locator("#event-card")
   await cards.first().waitFor()
   console.log(await cards.count())
})