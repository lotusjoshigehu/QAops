const {test, expect}=require('@playwright/test')


//clent app by locator

/*
  This test automates the complete e-commerce purchase flow using Playwright.
  Login to the website, fetch all products, select a specific product and add it to cart.
  Proceed to checkout, enter payment details, apply coupon and select the country.
  Place the order and extract the generated Order ID.
  Navigate to My Orders and verify that the Order ID matches the order summary.
*/

test('@web first test case', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.getByPlaceholder("email@example.com").fill("joshikamal626@gmail.com")
    await page.getByPlaceholder("enter your passsword").fill("Punj@bdogy1")
    await page.getByRole("button",{name:"Login"}).click()
    const title = page.locator(".card-body b") 
    // their are two method to show all the phone title 
    //first method(waitFor)
    await title.first().waitFor()
    console.log(await title.allTextContents())
    //second method(networkidle)
    await page.waitForLoadState("networkidle")// wait unitil network comes to load state. network is busy earlier in loading request so it wait untill network comes to ideal state 
    console.log(await title.allTextContents())// get all the phones names in a list 

    
    const products = page.locator(".card-body")// grab all products
    await products.filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:"Add To Cart"}).click()//wraps into one line
    await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click()/// clickin on cart button


   //to check whether in cart the zara coat 4 is visible or not
   //but the cart section is taking some time to display all the products so we have to make playwright to wait for load
   // so we make playwight to  wait for until the page is loaded
   await page.locator("div li").first().waitFor()
   await expect(page.getByText("ZARA COAT 3")).toBeVisible()// to see ZARA COAT 3 is visible or not 


   //click on checkout option
   await page.getByRole("button",{name:"Checkout"}).click()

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

   await page.getByRole("button",{name:"Apply Coupon"}).click()

   //now we have fill country in select country but their is some issue
   //fill() function can not fill the entry in the box line by line(sequentially)
   // but we have to fill the entry line by line so india can happen in country box
   // so we have used pressSquentially() 
   const country=page.getByPlaceholder("Select Country")
   await country.click()
   await country.pressSequentially("ind",{delay:100})
   await page.getByRole("button",{name:"India"}).nth(1).click()

   

   // finding label have a given user name or not
   const email="joshikamal626@gmail.com"
   const label= page.locator(".user__name [type='text']").first()
   await expect(label).toHaveText(email)

   //clicking on placeorder button
   await page.getByText("PLACE ORDER").click()

   // to check thank you order text is present or not
   expect(page.getByText("Thankyou for the order.")).toBeVisible()
   

 //to get orderid
  const orderID= await page.locator(".em-spacer-1 .ng-star-inserted").textContent()
  console.log(orderID)

  // to click on order button
  await page.getByRole("button",{name:"ORDERS"}).click()

  //wait for page to laod
  await page.locator("table").waitFor()

  const orders=page.locator("tbody tr")
  const orderCount=await orders.count()
  console.log(orderCount)

  for(let i=0;i<orderCount;i++)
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