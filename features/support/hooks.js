const { Before, After, BeforeStep, AfterStep, Status } = require("@cucumber/cucumber");
const { Pomanager } = require("../../playwrightautomation/pageObjects/Pomanegar")
const { chromium } = require('@playwright/test')


// excute before every scenrio(test case)(run before scenerio Tagged with regression and validation)
Before({tags:"@Regression or  @Validation"},async function () {

    //launching chrome browserand open it in headmode
    const browser = await chromium.launch(
        {
            headless: false
        })

    const context = await browser.newContext()
    this.page = await context.newPage()

    // decalrinng POmanager as a global variablewith the help of this keyword
    this.POmanager = new Pomanager(this.page)
})


//execute before all steps
/*
BeforeStep(function()
{

})
*/

//to check wheter a step in cucumber test is executed sucessfully or not
AfterStep(async function({result})
{
   if(result.status===Status.FAILED)
   {
     await this.page.screenshot({path:"screenshot1.png"})
   }
})



// execute after every scenerio(test case)
After( function()
    {
       console.log("i am last to execute")
    }
)