const {test,expect}=require('@playwright/test')


// getting the ui elements by locators
test("first test",async({browser})=>
{
   
   const context= await browser.newContext()
   const page=await context.newPage()
   test.setTimeout(60000)// timeout for particular test
   page.setDefaultTimeout(9000)// timeout for action for particulart text
   await page.goto("https://rahulshettyacademy.com/angularpractice/")
   console.log(await page.title())// get the title of the page

   //Playwright getBYlocators()

   //1.getByLabel():get the ui element by label name(text name)
   const checkbox= page.getByLabel("Check me out if you Love IceCreams!")
   await checkbox.click()

   const employee=page.getByLabel("Employed")
   await employee.click()

   const gender=page.getByLabel("Gender")
   await gender.selectOption("Male")

   //2.getByPlaceholder():if we have placholder in any ui element that we can get this by this locator
   const password=page.getByPlaceholder("Password")
   await password.pressSequentially("punj@bdogy1")

   //3.getByRole():get the ui element by their role
   const submit=page.getByRole("button",{name:"Submit"})
   await submit.click()

   //4.getByText():get the ui element by text
   const sucess= page.getByText("Success! The Form has been submitted successfully!.")
   await sucess.click()
   await sucess.isVisible()// check wehether sucess is visible or not,it return true or false

   //the default timeout for expect assertion is 5seconds
   //but if we have to increase this timeout then we have to use tome_out
   await expect(sucess).toBeVisible({timeout:10000})//it is the assertion method that will fails if the text is not presents
   // it is step level timeout,let see test level timeout
   const textExpect= expect.configure({timeout:9000})
   await textExpect(sucess).toBeVisible()


   const shop=page.getByRole("link",{name:"Shop"})
   await shop.click()


   const shopPage =page.locator(".row").nth(1)
   await shopPage.waitFor()

   const phoneNames=page.locator(".card-body a")
   await phoneNames.first().waitFor()
   console.log(await phoneNames.allTextContents())

   //click on the add button of nokia edge with help of filer() method
   await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button").click()// we do not have to mention the name of the button becayse their is only one buttoon their


})