import { expect,Page, Locator } from "@playwright/test"

export class dashboard {
        products:Locator
        cart:Locator
        title:Locator
        zara:Locator
        zaraCoat3:Locator

    constructor(page:Page) {

        this.products = page.locator(".card-body")// grab all products
        this.cart =page.locator("[routerLink*=cart]")
        this.title=page.locator(".card-body b")
        this.zara=page.locator("div li")
        this.zaraCoat3=page.locator("h3:has-text('ZARA COAT 3')")

    }

    async addToCart(productName:any) {

        await this.title.first().waitFor()
        console.log(await this.title.allTextContents())
        
        const count = await this.products.count()

        //iterate over the products
        // create our product name which we have to select
        for (let i = 0; i < count; i++) {
            if (await this.products.nth(i).locator("b").textContent() === productName)// valid whether it is matches to our product name or not
            {
                // add to cart
                await this.products.nth(i).locator("text= Add To Cart").click()// grab the element based pn the text name thst is Add To CarT
                break

            }

        }

    
    }

    async navigateToCart()
    {
        await this.cart.click()
    }

    async checkZara()
    {
         await this.zara.first().waitFor()
         expect(this.zaraCoat3).toBeTruthy()
    }
}

