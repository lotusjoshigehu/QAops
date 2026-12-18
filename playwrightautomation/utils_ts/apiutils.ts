export class apiutils
{

    
    apiContext:any
    loginPayload:string
    constructor(apiContext:any,loginPayload:string)
    {
      // to acess the apicontext in our class we have to write
      this.apiContext=apiContext// now it is being accessbile in our class
      //this refer to current class so if we attached a variable to that then the variable can be accesbile in class
      this.loginPayload=loginPayload
    }

    async getToken()
    {
       ////sending a post request to the url with data
          const loginResponse=await this.apiContext.post(
              "https://rahulshettyacademy.com/api/ecom/auth/login",
              {data:this.loginPayload}
          )
          
      
          // a response contains headers,url,body,status,statusText
          //now we want to get data from loginresponse
          const loginResponseData =await loginResponse.json()
          /*
         We convert the response using response.json() because the server usually sends data in JSON format, 
         which is received as a response body.
         JavaScript needs to parse that JSON into a JavaScript object so we can easily access its properties.
        */
      
         console.log(loginResponseData)
         const token = await loginResponseData.token//get the token 
         console.log(token) 
         
         return token
    }

    async createOrder(orderPayload:string)
    {
           let response={token:String,orderID:String}
           response.token =await this.getToken()
           const orderResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
             data:orderPayload,
             headers:
             {
                'Authorization':response.token,// to keep us authenticated
                'Content-Type':'application/json'
             }
            })
        
            const orderResponseData= await orderResponse.json()
            console.log(orderResponseData)
            const orderID=orderResponseData.orders[0]
            response.orderID=orderID
            return response
    }



}

