//copy the cliendappspec.js file
const {test,expect,request}=require("@playwright/test")
const { customtest }=require('../utils/fixtureutils.js')




customtest('Just Place the order', async({page,createOrder})=>
{

    //1.inserting the token in the local storage of the page,page.addInitScript(function,paramater)
    await page.addInitScript(value =>
    {
    window.localStorage.setItem('token',value)// set the token in the local storage 
    },createOrder.token)

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
   

  // to click on order button
  const orderBtn= page.locator("[routerlink*=myorders]").nth(0)
  await orderBtn.click()

  //wait for page to laod
  await page.locator("table").waitFor()

  const orders=page.locator("tbody tr")
  const orderCount=await orders.count()
  console.log(orderCount)

  await orders.filter({hasText:createOrder.orderID}).getByRole("button",{name:'View'}).click()

  //check whether the order summary contains correct  id or not
  const orderSummId= await page.locator(".col-text").textContent()
  expect(createOrder.orderID.includes(orderSummId)).toBeTruthy()
  

})