//copy the cliendappspec.js file
const {test,expect,request}=require("@playwright/test")
const apiutils=require('../utils/apiutils')
const loginPayload= {userEmail: "joshikamal626@gmail.com", userPassword: "Punj@bdogy1"}
const orderPayload={orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let response


//before all is used once before the all test case
//sending post request to the url with data and get the response
test.beforeAll( '@API TEST CASE', async()=>
{
    //like browser ,we also have to make an api context
    const apiContext = await request.newContext()
    //// call the api class
    const Apiutils= new apiutils(apiContext,loginPayload)
    response= await Apiutils.createOrder(orderPayload)// get response from creorder function

})



test('@API Just Place the order', async({page})=>
{

    //1.inserting the token in the local storage of the page,page.addInitScript(function,paramater)
    await page.addInitScript(value =>
    {
    window.localStorage.setItem('token',value)// set the token in the local storage 
    },response.token)

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
   

  // to click on order button
  const orderBtn= page.locator("[routerlink*=myorders]").nth(0)
  await orderBtn.click()

  //wait for page to laod
  await page.locator("table").waitFor()

  const orders=page.locator("tbody tr")
  const orderCount=await orders.count()
  console.log(orderCount)

  for(let i=0;i<orderCount;i++)
  {
      const sOrder= await orders.nth(i).locator("th").textContent()
      if(response.orderID.includes(sOrder))
      {
         await orders.nth(i).locator("text=View").click()
         console.log("done")
         break
      }

  }

  //check whether the order summary contains correct  id or not
  const orderSummId= await page.locator(".col-text").textContent()
  expect(response.orderID.includes(orderSummId)).toBeTruthy()
  

})