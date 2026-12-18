Feature: ecommerce validations
   @Regression
   Scenario: Placing the order
      Given login in ecommerce application with "joshikamal626@gmail.com" and "Punj@bdogy1"
      When add "ZARA COAT 3" in the cart
      Then  "ZARA COAT 3" is prsent in the cart
      When enter valid details with "joshikamal626@gmail.com" and place the order
      Then  check the order present in the order history page

   @Validation
   Scenario Outline:Showing Incorrect Message

      Given to login in ecommerce website with "<username>" and "<password>"
      Then checking whether incorrect username/password is displayed or not

      #run the test with two data sets
      Examples:
         | username           | password          |
         | rahulshetty        | Learning@830$3mK2 |
         | username@gmail.com | Password@123      |



