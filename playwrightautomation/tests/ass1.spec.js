const {test,expect}=require("@playwright/test")
const { match } = require("assert/strict")


/*
- Fill email field (locate by placeholder you@email.com)
- Fill password field (locate by label Password)
- Click the login button (locate by id #login-btn)
*/

//hi,just there

test("first test",async({page})=>
{
    //1
    /*
- Fill email field (locate by placeholder you@email.com)
- Fill password field (locate by label Password)
- Click the login button (locate by id #login-btn)
*/
    page.goto("https://eventhub.rahulshettyacademy.com")
    await page.getByPlaceholder("you@email.com").fill("kamaljoshi@gmail.com")
    await page.getByLabel("Password").fill("K@mal12345")
    await page.locator("#login-btn").click()

    //2
    /*
- Navigate to /admin/events
- Generate a unique event title using Test Event ${Date.now()} — store this in a variable, you will need it throughout the test
- Fill Title field (locate by id #event-title-input)
- Fill Description textarea (locate using #admin-event-form textarea)
- Fill City field (locate by label City)
- Fill Venue field (locate by label Venue)
- Fill Event Date & Time field (locate by label Event Date & Time) — use your futureDateValue() helper
- Fill Price ($) field (locate by label Price ($)) — use any number e.g. 100
- Fill Total Seats field (locate by label Total Seats) — use 50
- Click the submit button (locate by id #add-event-btn)
- Assert: toast message Event created! is visible

*/
 
    const gameName="28 December"
    await page.locator("#nav-events").click()
    const date=new Date()
    date.setDate(date.getDate()+1)
    await page.getByRole("button",{name:"Add New Event"}).click()
    const eventTitle="GTA VI LAUNCH"
    await page.locator("#event-title-input").fill(gameName)
    await page.locator("#admin-event-form textarea").fill("This is the event for the launch of the one of the latest game GTA VI")
    await page.getByLabel("Category").selectOption("Sports")
    await page.getByLabel("City").fill("Almora")
    await page.getByLabel("Venue").fill("Ragunath city Mall Ground, Main Road Almora ")
    await page.getByLabel("Event Date & Time").fill(date.toISOString().slice(0,16))//converts to Iso format and then remove second and miliseconds
    await page.getByLabel("Price").fill("500000")
    await page.getByLabel("Total Seats").fill("500")
    await page.locator("#add-event-btn").click()

    //3
    /*
     Navigate to /events
- Get all event cards (locate by data-testid="event-card")
- Assert the first card is visible (confirms page loaded)
- From all cards, filter for the one that contains your event title text
-  visible (timeout 5 seconds)Assert the matched card is
- Read the seat count text from that card (locate element containing text seat, parse integer from its inner text) — store this as seatsBeforeBooking
    */
    await page.locator("[data-testid='nav-events']").click()
    const cards=page.locator("#event-card").first()
    await cards.waitFor()
    await expect(cards).toBeVisible()
    const gtaCard=page.locator("#event-card").filter({hasText:gameName})
    await expect(gtaCard).toBeVisible({timeout:5000})
    const seats=await gtaCard.locator("span:has-text('seats')").innerText()// (500/500 seats)find the tag having text as seats
    const seatsBeforeBooking=parseInt(seats)
    console.log(seatsBeforeBooking)
    await gtaCard.getByText("Book Now").click()

    //4
    /*
    - Assert: element with id #ticket-count has text 1 (default quantity)
    - Fill Full Name (locate by label Full Name)
    - Fill Email (locate by id #customer-email)
    - Fill Phone (locate by placeholder +91 98765 43210)
    - Click the confirm button (locate by CSS class .confirm-booking-btn)
    */
    await page.locator(".space-y-6").waitFor()
    await expect(page.locator("#ticket-count")).toHaveText("1")
    await page.getByLabel("Full Name").fill("Kamal Joshi")
    await page.locator("#customer-email").fill("joshikamal626@gmail.com")
    await page.getByPlaceholder("+91 98765 43210").fill("+91 7466055583")
    await page.locator(".confirm-booking-btn").click()

    /*5
    - Locate the booking reference element (locate by CSS class .booking-ref, take .first())
    - Assert it is visible
    - Read its inner text, trim it — store as bookingRef
    */
    const bookingId=page.locator(".booking-ref")
    await expect(bookingId).toBeVisible()
    const bookingRef= (await bookingId.innerText()).trim()
    console.log(bookingRef)

    //6
    /*
    - Click the link View My Bookings
    - Assert: URL is BASE_URL/bookings
    - Get all booking cards (locate by id #booking-card)
    - Assert the first booking card is visible
    - Filter booking cards for the one that contains an element with class .booking-ref matching your bookingRef text
    - Assert that matched card is visible
    - Assert that matched card contains your eventTitle text
    */
    await page.getByRole("button",{name:'View My Bookings'}).click()
    await page.locator(".space-y-4.mb-8").waitFor()
    await expect(page).toHaveURL(/bookings/)
    const bookCards= page.locator("#booking-card").first()
    await expect(bookCards).toBeVisible()
    const matchCard=bookCards.filter({hasText:bookingRef})
    await expect(matchCard).toBeVisible()
    await expect(matchCard.filter({hasText:gameName})).toBeVisible()

    //7
    /*
    - Navigate back to /events
    - Assert the first event card is visible
    - Filter cards again using hasText: eventTitle
    - Assert the card is visible
    - Read the seat count text again (same as Step 3) — store as seatsAfterBooking
    - Assert: seatsAfterBooking === seatsBeforeBooking - 1
   */
    
    await page.locator("#nav-events").click()
    await page.reload()
    await cards.waitFor()
    await expect(cards).toBeVisible()
    const gtafterCard=page.locator("#event-card").filter({hasText:gameName})
    await expect(gtafterCard).toBeVisible()
    const seatsAfterBooking=parseInt(await gtafterCard.locator("span:has-text('seats')").innerText())
    console.log(seatsAfterBooking)
    expect(seatsAfterBooking).toBe(seatsBeforeBooking-1)


    


})