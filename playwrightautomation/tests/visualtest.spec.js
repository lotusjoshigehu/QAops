// visual testing in automation is to check the appearance  of ui elements 
//check how ui element is present
const {test,expect}=require('@playwright/test')

test.skip('visual testing',async({page})=>
{
            
    await page.goto("https://www.google.com/")// also try  with pininterst website
    // it wil capture the screenshot and comapre it with previous screenshot
    //if their is any mismatch in appreance then it will return an error   

    expect(await page.screenshot()).toMatchSnapshot("google.png")
    // first it will create the scrrenshot and give error
    //second time it will comapre the two screenshot
})
