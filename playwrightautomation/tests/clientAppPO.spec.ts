import { Page,expect,Locator,test } from "@playwright/test"
import { Pomanager } from "../pageObjects_ts/Pomanegar"

import dataset from "../utils_ts/placeOrderTestData.json"
//json data => json string => json object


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


   await DashBoard.checkZara()

   const checkOut = POmanager.checkOut()
   await checkOut.payment(data.userEmail)


   const validOrderId = POmanager.validOrderId()
   await validOrderId.orderId()


})

}