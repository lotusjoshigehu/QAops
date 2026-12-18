const base= require('@playwright/test')
const {request} = require('@playwright/test')
const apiutils=require('./apiutils.js')
const loginPayload= {userEmail: "joshikamal626@gmail.com", userPassword: "Punj@bdogy1"}
const orderPayload={orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
//extend the test

const customtest =base.test.extend({

   // create a authenticated fixture
        authenticatedPage: async ({ browser},use) => {
            const context= await browser.newContext()
            const page= await context.newPage()
            await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
            await page.locator("#userEmail").fill("joshikamal626@gmail.com")
            await page.locator("[type='password']").fill("Punj@bdogy1")
            await page.locator("#login").click()
            await page.waitForLoadState("networkidle")
            
            

            //return the page ,bow this page is stored in authenticatedPage
            // authenticated page is itself a page
            await use(page)
            // any code written after this considerd as tear down(code whivh finish after a test finishes )
            // await context.close()
        },


        createOrder: async({},use)=>
        {
          const apiContext = await request.newContext()
          const apiUtils = new apiutils(apiContext,loginPayload)
          const response= await apiUtils.createOrder(orderPayload)
          await use(response)

        },

        testDataForOrder:
        {
            productName:"Adidas Orginal",
            userEmail: "joshikamal626@gmail.com", 
            userPassword: "Punj@bdogy1"

        }

        

})

module.exports={customtest}   

