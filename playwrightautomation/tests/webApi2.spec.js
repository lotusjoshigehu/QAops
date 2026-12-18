// login in website once and then collect storage data(cokkies local storage data) , 
// store them in json file and inject them in browser context from next time
//injecting the storage data in new beowser context
const {test, expect}=require('@playwright/test')
let webContext;

///login in the website once
test.beforeAll('@API inject cookies test case',async({browser})=>
{
    const context= await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    const userName= page.locator("#userEmail")
    const password= page.locator("[type='password']")
    await userName.fill("joshikamal626@gmail.com")
    await password.fill("Punj@bdogy1")
    const loginBtn = page.locator("#login")
    await loginBtn.click()
    await page.waitForLoadState("networkidle")// wait until network comes to ideal state so we can get data in state.json file


    //get the cookies and store them in json file
    await context.storageState({path:'state.json'})//used to save browser state in json file

    //injecting the storage data in new beowser context
    webContext = await browser.newContext({storageState:'state.json'})


})

test('first test case', async()=>
{
    const page= await webContext.newPage()
    await page.goto("https://rahulshettyacademy.com/client/")
    const title = page.locator(".card-body b") 
    // their are two method to show all the phone title 
    //first method(waitFor)
    await title.first().waitFor()
    console.log(await title.allTextContents())
    //second method(networkidle)
    await page.waitForLoadState("networkidle")// wait unitil network comes to load state. network is busy earlier in loading request so it wait untill network comes to ideal state 
    console.log(await title.allTextContents())// get all the phones names in a list 

    
    const products = page.locator(".card-body")// grab all products
    const count= await products.count()
    console.log(count)
    
    //iterate over the products
    const productName= "ZARA COAT 3"  // create our product name which we have to select
    for(let i=0;i<count;i++)
{
   if( await products.nth(i).locator("b").textContent()=== productName)// valid whether it is matches to our product name or not
   {
    // add to cart
    await products.nth(i).locator("text= Add To Cart").click()// grab the element based pn the text name thst is Add To CarT
    break

   }
      
}

 const cart =page.locator("[routerLink*=cart]")
   await cart.click()

   //to check whether in cart the zara coat 4 is visible or not
   //but the cart section is taking some time to display all the products so we have to make playwright to wait for load
   // so we make playwight to  wait for until the page is loaded
   await page.locator("div li").first().waitFor()

   const visible=await page.locator("h3:has-text('ZARA COAT 3')").isVisible()// finding h3 tag and then seeing it have ZARA COAT 3
   expect(visible).toBeTruthy()//to check whether the visibble return true or not

   //click on checkout option
   const checkOut= page.locator('text="Checkout"')
   await checkOut.click()

   const card =page.locator('[type="text"]').nth(0)
   await card.fill("4126 7789 6419")

   const month=page.locator("select.ddl").nth(0)
   await month.selectOption("12");
   

   const day=page.locator("select.ddl").nth(1)
   await day.selectOption("31")

   const cvv=page.locator(".txt").nth(1)
   await cvv.fill("1234")

   const name=page.locator(".txt").nth(2)
   await name.fill("kamal Joshi")

   const coupun=page.locator(".txt").nth(3)
   await coupun.fill("rahulshettyacademy")

   const apply= page.locator("[type='submit']")
   await apply.click()

   //now we have fill country in select country but their is some issue
   //fill() function can not fill the entry in the box line by line(sequentially)
   // but we have to fill the entry line by line so india can happen in country box
   // so we have used pressSquentially() 
   const country= page.locator("[placeholder='Select Country']")
   await country.click()
   await country.pressSequentially("ind",{delay:100})
   const dropDown =page.locator(".ta-results")
   await dropDown.waitFor()
   const options =dropDown.locator("button")
   const ocount= await options.count()
   for(let i=0;i<ocount;i++)
   {
      if (await options.nth(i).textContent()===" India" )
      {
         await options.nth(i).click()
         break
      }
   }

   // finding label have a given user name or not
   const email="joshikamal626@gmail.com"
   const label= page.locator(".user__name [type='text']").first()
   await expect(label).toHaveText(email)

   //clicking on placeorder button
   const placeOrder=page.locator(".action__submit")
   await placeOrder.click()

   // to check thank you order text is present or not
   const thank=  page.locator(".hero-primary")
   await expect(thank).toHaveText(" Thankyou for the order.")

 //to get orderid
  const orderID= await page.locator(".em-spacer-1 .ng-star-inserted").textContent()
  console.log(orderID)

  // to click on order button
  const orderBtn= page.locator("[routerlink*=myorders]").nth(0)
  await orderBtn.click()


  //wait for page to laod
  await page.locator("table").waitFor()

  const orders=page.locator("tbody tr")
  const orderCount=await orders.count()
  console.log(orderCount)

  for(const i=0;i<orderCount;i++)
  {
      const sOrder= await orders.nth(i).locator("th").textContent()
      if(orderID.includes(sOrder))
      {
         await orders.nth(i).locator("text=View").click()
         console.log("done")
         break
      }

  }

  //check whether the order summary contains correct  id or not
  const orderSummId= await page.locator(".col-text").textContent()
  expect(orderID.includes(orderSummId)).toBeTruthy()
  

})


// just to tell the advantage of injecting storage data
test(' second test case', async()=>
{
    const page= await webContext.newPage()
    await page.goto("https://rahulshettyacademy.com/client/")
    const title = page.locator(".card-body b") 
    // their are two method to show all the phone title 
    //first method(waitFor)
    await title.first().waitFor()
    console.log(await title.allTextContents())
    //second method(networkidle)
    await page.waitForLoadState("networkidle")// wait unitil network comes to load state. network is busy earlier in loading request so it wait untill network comes to ideal state 
    console.log(await title.allTextContents())

})    


