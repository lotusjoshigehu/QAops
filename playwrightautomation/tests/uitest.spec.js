const {test,expect} =require('@playwright/test')// launches a browser and provide a page to each test 
//run the test cases in parllel mode
//test.describe.configure({mode:"parallel"})

//if first test case fails  the another test case will also fails
test.describe.configure({mode:"serial"})


//go the instance,enter incorrect username and password,click on sigin 
// then correct them and then again sigin
//then display,first second and at last all elements
test('@web browser contest playwright test', async ({browser})=>// browser is a  global variable(fixtures)
{
    const context= await browser.newContext()//create an browser instance
    const page =await context.newPage()//create a new page in browser to automate
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")//in page we go to the mentioned url 

    const userName=page.locator("#username")
    const password=page.locator("[name='password']")
    const signInBtn= page.locator("#signInBtn")

    await userName.fill("rahulshetty")// locate to the username editbox and fill rahulshettyacademy in that
    await password.fill("Learning@830$3mK2")// locate to the password editbox and fill Learning@830$3mK2 in that
    await signInBtn.click()// click on signin button

    const error= await page.locator("[style*='block']").textContent()// this gives Incorrect username/Password
    console.log(error)//to display the error message when we type incorrect name and password
    await expect(error).toContain("Incorrect")// whether the error conatin Incorrect word or not,if we type incoreection like that it will give error
    await userName.fill("rahulshettyacademy")// now we are filling the correct user name 
    await signInBtn.click()// clicking on sigin button

    const title= page.locator(".card-body a")
    console.log(await title.nth(0).textContent())// grab the first phone title (.nth(0)) grab first
    console.log(await title.nth(1).textContent())// grab the second phone title (.nth(1)) grab second
    await page.waitForLoadState("networkidle")// wait untill network becomes ideal
    console.log(await title.allTextContents())//grab the all text contents but return empty array because this method doesnt wait for the elements to load on the page
    //doesnt wait for 30 seconds and playwright doest have knowledge that list have 0 elements or not in previos method it have becaus e we grabbinng single elemnet on that  

})

// select dropdown and radio buttons 
// to check the checkbox ix clicked or not 
//link is blinking or not
test(' page playwright test', async ({page})=>// browser is a  global variable(fixtures)
{
    // page will step previous two steps as we dont have cookies
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

    // select drop down menu
    const dropdown =await page.locator("select.form-control")// select the drop down menu select is tagname and form-control is class name
    await dropdown.selectOption("consult")// select the consultent option

   
    // select radio button
    const radio =page.locator("[value='user']")// locate the user button
    await radio.click()
    await page.locator("#okayBtn").click()//click on okay button when we externally click on user 

    //their are two ways that the radio button is being check
    //First method(.tobeChecked())
    await expect(radio).toBeChecked()// passed the test case

    //Second method(.isChecked())
    console.log(await radio.isChecked())// gives a bollen value either true or false

    const checkbox= page.locator("#terms")
    await checkbox.click()
    await expect( await checkbox).toBeChecked() //to check whether checkbox button is checked(to be clicked or not),it return true
    await checkbox.uncheck()// now the checkbox button is unclicked 
    await expect( await checkbox.isChecked()).toBeFalsy()//this method is used to check that checkbox  button is unclicked 
    //tobechecked batayega ki checkbox button unclicked hai toh false return hoga
    //  and tobefalsy bateyga ki ye false hona cjhaiye toh ye assertion pass ho jaeggaa


    //to check link is blinking or not
    //to make the link is blinking or not we have to check whether it have classname as blinkintext or not , if it have not then it is not blinking.
    const link=page.locator('[href*="documents-request"]')// find the url
    await expect(link).toHaveAttribute("class","blinkingText")// check whether ut have a class having named as blinkingText

    

})// test.only() runs on that particular test 

//to check whether the another link have a (Please email us at mentor@rahulshettyacademy.com with below template to receive response) text or not
// then put the domain name in the username
test(" another link", async({browser})=>
{
  const context =await browser.newContext()
  const page= await context.newPage()
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
  const link=page.locator('[href*="documents-request"]')


  //const page2=context.waitForEvent('page') => //this method is wait whether the page is opens in background or not
  //await link.click() => //we are clicking on the link

  // ham ye chathe hai ki ye dono steps parrlely run ho 
  //kyoki agar ham step1 ko phele linhge toh vo wait kartha rahega pageb ko lond hone ke liye
  // or agar ham step2 ko phele linge toh page load nahi hoga
  // isilye ham promise.all ka use karenge jisse both steps parrlely run honge
  
  const [nextPage]=await Promise.all([
    context.waitForEvent('page'), // wait karrega ki page laod ho,promise is pending
    await link.click() ])// then link me click ho jaega , or page load ho jayega new tab par
  
// promise.all() ye insure karega ki further steps ka execution na ho untill step1,step2 complete na hoo


   const content = await nextPage.locator(".red").textContent()
   console.log(content)
   // extracting the domain name from content
   const arr= content.split("@")// split the content in two half from where it find @
   const domain = arr[1].split(" ")[0]//split the second part of array again in two where the find whitespace and then grab the 2nd part
   console.log(domain)

   // now we have to put the domain name in user name
   const userName= page.locator("#username")
   await userName.fill(domain)
   //.textContent() can not grab the value in run time
   //.inputValue() can garb the value in run  time
   console.log(await userName.inputValue())

  })




