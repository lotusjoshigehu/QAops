# file woth paramaterized datasets
Feature:Ecommerce2 validation
@Validation
Scenario Outline:Showing Incorrect Message

    Given to login in ecommerce website with "<username>" and "<password>"
    Then checking whether incorrect username/password is displayed or not



#run the test with two data sets
Examples:
    | username     | password |
    | rahulshetty  | Learning@830$3mK2| 
    | username@gmail.com |Password@123 |