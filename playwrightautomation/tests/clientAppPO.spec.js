const { test, expect } = require('@playwright/test')
const { Pomanager } = require("../pageObjects/Pomanegar")
//json data => json string => json object
const dataset=JSON.parse(JSON.stringify(require("../utils/placeOrderTestData.json")))


/*
  This test automates the complete e-commerce purchase flow using Playwright.
  Login to the website, fetch all products, select a specific product and add it to cart.
  Proceed to checkout, enter payment details, apply coupon and select the country.
  Place the order and extract the generated Order ID.
  Navigate to My Orders and verify that the Order ID matches the order summary.
*/
for (const data of dataset)
{
test(`playwight test case ${data.productName}`, async ({ page }) => {
   const POmanager = new Pomanager(page)
  

   const loginPage = POmanager.getLogin()
   await loginPage.goTo()
   await loginPage.login(data.userEmail,data.userPassword)

   const DashBoard = POmanager.dashboard()
   await DashBoard.addToCart(data.productName)
   await DashBoard.navigateToCart()


   await DashBoard.checkZara(expect)

   const checkOut = POmanager.checkOut()
   await checkOut.payment(expect,data.userEmail)


   const validOrderId = POmanager.validOrderId(page)
   await validOrderId.orderId(expect)


})

}