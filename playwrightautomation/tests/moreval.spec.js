const {test,expect}=require("@playwright/test")

test("first test",async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    // await page.goto("https://google.com")
    // await page.goBack()// for going back 
    // await page.goForward()//for going forward

    await expect(page.locator("#displayed-text")).toBeVisible()
    await page.locator("#hide-textbox").click()
    await expect(page.locator("#displayed-text")).toBeHidden()
    page.on('dialog',dialog=>dialog.accept())
    await page.locator("[value='Confirm']").click()
    await page.locator("#mousehover").hover()

    //switching from parent frame to child frame
    const framePage= page.frameLocator("#courses-iframe")
    await framePage.locator("[href='lifetime-access']:visible").nth(1).click()//select those loactor which is visible
    await framePage.locator(".row.clearfix").first().waitFor()
    const subscribers=await framePage.locator(".text h2 span").textContent()
    console.log(subscribers)

})