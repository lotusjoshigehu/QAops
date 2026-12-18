// loginto application, then create order and check the order in trhe historypage
// injecting fixture(resulable stepup) directly in the text 

const {test,expect}=require('@playwright/test')
const { customtest }=require('../utils/fixtureutils')


customtest('fixture test',async({authenticatedPage,createOrder,testDataForOrder})=>
{
   await authenticatedPage.goto("https://rahulshettyacademy.com/client/")
   await authenticatedPage.locator("[routerlink*=myorders]").click()
   await authenticatedPage.locator("table").waitFor()
   await expect(authenticatedPage.getByText(createOrder.orderID)).toBeVisible()
   console.log(testDataForOrder.productName)

})
