import { expect,Page, Locator } from "@playwright/test"
export class checkout {
   page:Page
   checkOutButton: Locator
   card: Locator
   month: Locator
   day: Locator
   cvv: Locator
   name: Locator
   coupun: Locator
   apply: Locator
   country: Locator
   dropDown: Locator
   options: Locator
   label: Locator
   placeOrder: Locator
   thank: Locator


   constructor(page: Page) {
      this.page=page
      this.checkOutButton = page.locator('text="Checkout"')
      this.card = page.locator('[type="text"]').nth(0)
      this.month = page.locator("select.ddl").nth(0)
      this.day = page.locator("select.ddl").nth(1)
      this.cvv = page.locator(".txt").nth(1)
      this.name = page.locator(".txt").nth(2)
      this.coupun = page.locator(".txt").nth(3)
      this.apply = page.locator("[type='submit']")
      this.country = page.locator("[placeholder='Select Country']")
      this.dropDown = page.locator(".ta-results")
      this.options = this.dropDown.locator("button")
      this.label = page.locator(".user__name [type='text']").first()
      this.placeOrder = page.locator(".action__submit")
      this.thank = page.locator(".hero-primary")



   }

   async payment(userEmail:any) {
      await this.checkOutButton.click()
      await this.card.fill("4126 7789 6419")
      await this.month.selectOption("12");
      await this.day.selectOption("31")
      await this.cvv.fill("1234")
      await this.name.fill("kamal Joshi")
      await this.coupun.fill("rahulshettyacademy")
      await this.apply.click()


      await this.country.click()
      await this.country.pressSequentially("ind", { delay: 100 })
      await this.dropDown.waitFor()
      const count = await this.options.count()

      for (let i = 0; i < count; i++) {
         if (await this.options.nth(i).textContent() === " India") {
            await this.options.nth(i).click()
            break
         }
      }


      await expect(this.label).toHaveText(userEmail)
      await this.placeOrder.click()
      await expect(this.thank).toHaveText(" Thankyou for the order.")

   }
}

