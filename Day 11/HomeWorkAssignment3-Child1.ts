import { Brrowser } from "./HomeWorkAssignment3-Parent1";

class Chrome extends  Brrowser {

    //property

    //constructor

    //method

     override openURL():void{
       console.log(`Overide: Open the ${this.browserName} with ${this.browserVersion}`);
       
    }

    openIncognito():void {

        console.log("Use Incognito for the chrome browser launch");

    }


     clearCache():void{

         console.log("Clear Cache of Chrome browser");

     }

}
//object
let know1 = new Chrome("Chrome-overide", "78.77")
know1.openURL()
know1.openIncognito()
know1.clearCache()
know1.closeBrowser()
