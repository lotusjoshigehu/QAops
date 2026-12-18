const base=require('@playwright/test')
const {request} =require('@playwright/test')
const gmailPayload={email: "kamaljoshi@gmail.com", password: "K@mal12345"}
const eventPayload = {
    title: "Taki Birthday",
    description: "birthday party",
    category: "Conference",
    city: "Bengal",
    eventDate: "2027-12-28T06:48:00.000Z",
    price: 5,
    totalSeats: 1000,
    venue: "Bengal, ragunath city hall"
};

const customtest = base.test.extend(
    {
        authenticatePage: async({page},use)=>
        {
            await page.goto("https://eventhub.rahulshettyacademy.com/login")
            await page.getByPlaceholder("Email").fill(gmailPayload.email)
            await page.getByLabel("Password").fill(gmailPayload.password)
            await page.getByRole("button",{name:'Sign In'}).click()
            await use(page)
        },

        createEvent: async({page},use)=>
        {
             const apiContext= await request.newContext()
             const loginResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
                {
                   data:gmailPayload
                })

            const loginResponseData= await loginResponse.json()
            const token =await loginResponseData.token
        
            
             const createResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/events",
                {
                   data:eventPayload,
                   headers:
                   {
                    'Authorization':`Bearer ${token}`,
                    'Content-Type':"application/json"

                   }
                })

            const createResponseData= await createResponse.json()
            console.log(createResponseData.data.id)
            await use(createResponseData)
        }
    }
)

module.exports =customtest

