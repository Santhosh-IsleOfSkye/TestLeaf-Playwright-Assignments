import { BasePage } from "./Abstract BasePage2";
import {PageRules} from "./Interface PageRules1"

export class LoginPage extends BasePage implements PageRules {
    
    //property

    //constructor

    //method

     verifyPage():void{

        console.log("Login Page Verified");
     }

     enterUsername():void{
           console.log("Username Entered")
     }
       
     enterPassword():void{
         console.log("Password Entered")

    }
     clickLogin():void{
        console.log("Login Button Clicked")

     }
}
//object
 let Results1 = new LoginPage
 Results1.waitForPageLoad()
 Results1.verifyPage()
 Results1.enterUsername()
 Results1.enterPassword()
 Results1.clickLogin()
 Results1.getPageTitle()