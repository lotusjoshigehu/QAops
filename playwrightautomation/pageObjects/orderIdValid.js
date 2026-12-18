class orderIdvalid
{
    constructor(page)
    {
       this.page=page 
       this.orderBtn= page.locator("[routerlink*=myorders]").nth(0)
       this.orders=page.locator("tbody tr")
       this.orderCount=this.orders.count()

    }

    async orderId(expect)
    {
       const orderID=await this.page.locator(".em-spacer-1 .ng-star-inserted").textContent()
       console.log(orderID)
       await this.orderBtn.click()
       await this.page.locator("table").waitFor()
     
       const orderCount=await this.orders.count()
       console.log(orderCount)
     
       for(let i=0;i<orderCount;i++)
       {
           const sOrder= await this.orders.nth(i).locator("th").textContent()
           if(orderID.includes(sOrder))
           {
              await this.orders.nth(i).locator("text=View").click()
              console.log("done")
              break
           }
     
       }
     
       //check whether the order summary contains correct  id or not
       const orderSummId= await this.page.locator(".col-text").textContent()
       expect(orderID.includes(orderSummId)).toBeTruthy()
       
    }
}

module.exports={orderIdvalid}