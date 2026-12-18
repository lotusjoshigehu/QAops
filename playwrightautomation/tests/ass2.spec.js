const {test,expect}=require('@playwright/test')

/*
- BASE_URL = https://eventhub.rahulshettyacademy.com
- Credentials: Use your own credentials
- Write a reusable loginAndGoToBooking(page) helper that logs in and confirms the Browse Events → link is visible
Test 1 — Single ticket booking is eligible for refund
Step 1 — Login
- Call your login helper


*/
async function loginAndGoToBooking(page)
{
    await page.goto("https://eventhub.rahulshettyacademy.com")
    await page.getByPlaceholder("you@email.com").fill("kamaljoshi@gmail.com")
    await page.getByLabel("Password").fill("K@mal12345")
    await page.getByRole("button",{name:"Sign In"}).click()
}

test("first Test Case", async ({page})=>
{
    /*
   - Navigate to /events
   - Click Book Now on the very first event card (locate data-testid="event-card" → first → data-testid="book-now-btn")
   - Fill Full Name, Email (your email), Phone
   - Click confirm button (.confirm-booking-btn)
    */
    await loginAndGoToBooking(page)
    await page.locator("[data-testid='nav-events']").click()
    const card1=page.locator('[data-testid="event-card"]').nth(1)
    await card1.waitFor()
    await card1.locator("[data-testid='book-now-btn']").click()
    await page.locator(".space-y-6").waitFor()
    await page.getByLabel("Full Name").fill("Kamal Joshi")
    await page.getByLabel("Email").fill("joshikamal626@gmail.com")
    await page.getByLabel("Phone Number").fill("7466055583")
    await page.locator(".confirm-booking-btn").click()

    /*
    - Click View My Bookings link
    - Assert URL is /bookings
    - Click the first View Details link
    - Assert: text Booking Information is visible on the page
    */
   await page.getByRole("link",{name:"View My Bookings"}).click()
   await expect(page).toHaveURL(/bookings/)
   await page.locator("#booking-card").first().waitFor()
   await page.locator("#booking-card").first().getByRole("link",{name:"View Details"}).click()
   await expect(page.getByText("Booking Information")).toBeVisible()

    /*
   - Read booking ref from page
   - Read event title from h1
   - Assert validation : "first character of booking ref equals first character of event title"
    */

   const bookingRef= (await page.locator("span.text-sm").first().textContent())[0]
   const eventTitle= (await page.locator("h1").textContent())[0]
   expect(bookingRef).toBe(eventTitle)
   console.log(bookingRef)
   console.log(eventTitle)

    /*
   - Click the Check Refund Eligibility button
   - Assert: spinner element (#refund-spinner) is immediately visible
   - Assert: spinner is no longer visible within 6 seconds
    */
    await page.locator("#check-refund-btn").click()
    await expect(page.locator("#refund-spinner")).toBeVisible()
    await expect(page.locator("#refund-spinner")).toBeHidden({timeout:6000})// spinner should be hidden or  not visible in dom aafter 6 seconds
    await expect(page.locator("#refund-result")).toBeVisible()
    await expect(page.locator("#refund-result")).toContainText("Eligible for refund.")
    await expect(page.locator("#refund-result")).toContainText("Single-ticket bookings qualify for a full refund")

})


test("second case",async ({page})=>
{
    /*
   Steps 1–2 — Same as Test 1, except after navigating to the event detail page
   click the + button twice to increase quantity to 3 before filling the form
   Locate the increment button with button:has-text("+") and click it twice
    */
    await loginAndGoToBooking(page)
    await page.locator("[data-testid='nav-events']").click()
    const card1=page.locator('[data-testid="event-card"]').nth(1)
    await card1.waitFor()
    await card1.locator("[data-testid='book-now-btn']").click()
    await page.locator(".space-y-6").waitFor()
    await page.locator("button:has-text('+')").click()
    await page.locator("button:has-text('+')").click()
    await page.getByLabel("Full Name").fill("Kamal Joshi")
    await page.getByLabel("Email").fill("joshikamal626@gmail.com")
    await page.getByLabel("Phone Number").fill("7466055583")
    await page.locator(".confirm-booking-btn").click()


    /*
   Steps 3–5 — Identical to Test 1
   Step 6 — Validate result (different assertions)
   Assert result contains Not eligible for refund
   Assert result contains Group bookings (3 tickets) are non-refundable
    */


   await page.getByRole("link",{name:"View My Bookings"}).click()
   await expect(page).toHaveURL(/bookings/)
   await page.locator("#booking-card").first().waitFor()
   await page.locator("#booking-card").first().getByRole("link",{name:"View Details"}).click()
   await expect(page.getByText("Booking Information")).toBeVisible()

    /*
   - Read booking ref from page
   - Read event title from h1
   - Assert validation : "first character of booking ref equals first character of event title"
    */

   const bookingRef= (await page.locator("span.text-sm").first().textContent())[0]
   const eventTitle= (await page.locator("h1").textContent())[0]
   expect(bookingRef).toBe(eventTitle)
   console.log(bookingRef)
   console.log(eventTitle)

    /*
   - Click the Check Refund Eligibility button
   - Assert: spinner element (#refund-spinner) is immediately visible
   - Assert result contains Not eligible for refund
   -Assert result contains Group bookings (3 tickets) are non-refundable
    */
    await page.locator("#check-refund-btn").click()
    await expect(page.locator("#refund-spinner")).toBeVisible()
    await expect(page.locator("#refund-result")).toBeVisible()
    await expect(page.locator("#refund-result")).toContainText("Not eligible for refund")
    await expect(page.locator("#refund-result")).toContainText("Group bookings (3 tickets) are non-refundable")
})

