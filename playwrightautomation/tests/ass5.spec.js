const {expect}=require('@playwright/test')
const customtest=require('../utils/ass5fix')

customtest("assigment test",async({authenticatePage, createEvent}) =>
{
    await authenticatePage.goto("https://eventhub.rahulshettyacademy.com/events")
    await expect(authenticatePage.getByText(createEvent.data.title)).toBeVisible()
    console.log(createEvent.data.title)

})