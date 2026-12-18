// *****************how to make a response******************************

//to check (You have No Orders to show at this time.Please Visit Back Us) is displayed on screen)
// we have to inject empty data in the getOrders route on network tab

const {test,expect,request}=require("@playwright/test")
const apiutils=require('../utils/apiutils')
const loginPayload= {userEmail: "joshikamal626@gmail.com", userPassword: "Punj@bdogy1"}
const orderPayload={orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
const fakeOrderPayload={data:[],message:"No Orders"}
let response


//before all is used once before the all test case
//sending post request to the url with data and get the response
test.beforeAll( 'API TEST CASE', async()=>
{
    //like browser ,we also have to make an api context
    const apiContext = await request.newContext()
    //// call the api class
    const Apiutils= new apiutils(apiContext,loginPayload)
    response= await Apiutils.createOrder(orderPayload)// get response from creorder function

})



test('Just Place the order', async({page})=>
{

    //1.inserting the token in the local storage of the page,page.addInitScript(function,paramater)
    await page.addInitScript(value =>
    {
    window.localStorage.setItem('token',value)// set the token in the local storage 
    },response.token)


    //we have to insert fake response in the browser
    //actual senioroo: Api gives response => to browser => and browser will render the data
    // our seniroo: Api gives response => now we send the fake response through playwright => to browser => and browser will render the data

await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",// go to api url
       async route=>
        {
            const response = await page.request.fetch(route.request())// get the api response
            // insert fake response that is fake OrderPayload
            await route.fulfill(
                {
                    response,
                    body:JSON.stringify(fakeOrderPayload)//convert js into json
                }
            )
        })

   

  // to click on order button
  const orderBtn= page.locator("[routerlink*=myorders]").nth(0)
  await orderBtn.click()

  //await page.waitForResponse("api url") open comments if any delay happens
  console.log(await page.locator(".mt-4").textContent())
  await expect(page.locator(".mt-4")).toContainText("You have No Orders to show at this time.")
  await expect(page.getByText("You have No Orders to show at this time.")).toBeVisible()

})