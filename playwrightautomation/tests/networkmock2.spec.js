// mocking the request this time

const {test,expect}=require('@playwright/test')


test('security check',async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    const userName= page.locator("#userEmail")
    const password= page.locator("[type='password']")
    await userName.fill("joshikamal626@gmail.com")
    await password.fill("Punj@bdogy1")
    const loginBtn = page.locator("#login")
    await loginBtn.click()
    const title = page.locator(".card-body b") 
    await title.first().waitFor()
    console.log(await title.allTextContents())

    const orderBtn= page.locator("[routerlink*=myorders]").nth(0)
    await orderBtn.click()

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route=> route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b0a8e47f1e24e33a3d06784"})
    )

    await page.locator("button:has-text('View')").nth(0).click()
    console.log( await page.locator(".blink_me").textContent())
    await page.pause()

})