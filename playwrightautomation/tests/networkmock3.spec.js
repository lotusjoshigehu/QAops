//abort the api response
const {test,expect,request}=require('@playwright/test')


test(' browser contest playwright test', async ({browser})=>// browser is a  global variable(fixtures)
{
    const context= await browser.newContext()//create an browser instance
    const page =await context.newPage()//create a new page in browser to automate

     // *************abort the css file *************
    page.route('**/*.css',route=>route.abort())

    // *************block images*********************
    page.route('**/*.{jpg,png,jpeg}',route=>route.abort())

    // print request url when  any request happens in our page
    page.on('request',request=>console.log(request.url()))

    // print response url when any response happens in our page
    page.on('response',response=>console.log(response.url,response.status()))

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")//in page we go to the mentioned url 


    const userName= page.locator("#username")
    const password= page.locator("[name='password']")
    const signInBtn=page.locator("#signInBtn")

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