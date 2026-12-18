const {test, request, expect}=require('@playwright/test')
const path = require('node:path')
const loginPayload={email: "yahoo123456@gmail.com", password: "yahoo74660@A"}
const gmailPayload={email: "kamaljoshi@gmail.com", password: "K@mal12345"}
let token
let eventId
let yahooBookingId

async function gmailUser(page)
{
    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    await page.getByPlaceholder("Email").fill(gmailPayload.email)
    await page.getByLabel("Password").fill(gmailPayload.password)
    await page.getByRole("button",{name:'Sign In'}).click()
    // capture the screenshot of  login button
    await page.locator("#login-btn").screenshot({path:"loginButton.png"})

    //capture the screenshot of full page
    await page.screenshot({path:"screenshot.png"})
    
    await page.locator("#event-card").nth(0).waitFor()

}
test('assignment',async({page})=>
{

  const apiContext= await request.newContext()
  const loginResponse= await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
        {
         data:loginPayload
        })

        const loginResponseData= await loginResponse.json()
        
        token= await loginResponseData.token
        console.log(token)

  expect(loginResponse.ok()).toBeTruthy()
  expect(loginResponse.status()).toBe(200)

  const eventResponse= await apiContext.get("https://api.eventhub.rahulshettyacademy.com/api/events",
        {
         headers:
         {
            'Authorization':`Bearer ${token}`
         }
        })


        const eventResponseData= await eventResponse.json()
        eventId= await eventResponseData.data[1].id
        console.log(eventId)


     const bookingResponse= await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/bookings",
        {
         data:
         {
           eventId:eventId,
           customerName: "Yahoo User",
           customerEmail:"yahoo123456@gmail.com",
           customerPhone:"1234567890",
           quantity:1
         },   
         headers:
         {
            'Authorization':`Bearer ${token}`
         }
        }) 

    console.log(bookingResponse)
    const bookingResponseData= await bookingResponse.json()
    yahooBookingId= bookingResponseData.data.id
    console.log(yahooBookingId)


    await gmailUser(page,gmailPayload)

    await page.goto(`https://eventhub.rahulshettyacademy.com/bookings/${yahooBookingId}`)
    await page.waitForLoadState('networkidle')
    await expect(page.getByText("Access Denied")).toBeVisible()
    await expect(page.getByText("You are not authorized to view this booking")).toBeVisible()

})



