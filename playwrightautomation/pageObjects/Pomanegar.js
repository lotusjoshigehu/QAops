const { dashboard } = require('./dashboard')
const {loginPage}=require('./login')
const {checkout}=require("./checkout")
const {orderIdvalid}=require('./orderIdValid')
class Pomanager
{
    constructor(page)
    {
        this.LoginPage=new loginPage(page)
        this.Dashboard=new dashboard(page)
        this.CheckOut=new checkout(page)
        this.OrderIdvalid= new orderIdvalid(page)

    }


    getLogin()
    {
        return this.LoginPage
    }

    dashboard()
    {
        return this.Dashboard
    }
   
    checkOut()
    {
        return this.CheckOut
    }

    validOrderId()
    {
       return this.OrderIdvalid
    }
}

module.exports ={Pomanager}