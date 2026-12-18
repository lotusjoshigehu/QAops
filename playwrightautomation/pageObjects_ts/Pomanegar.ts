import {Page } from '@playwright/test';
import { dashboard } from "./dashboard"
import { loginPage } from "./login"
import {checkout} from "./checkout"
import { orderIdvalid } from "./orderIdValid"

export class Pomanager
{
    page:Page
    LoginPage:loginPage
    Dashboard:dashboard
    CheckOut:checkout
    OrderIdvalid:orderIdvalid

    constructor(page:any)
    {
        this.page=page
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

