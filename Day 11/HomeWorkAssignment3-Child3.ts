import { Brrowser } from "./HomeWorkAssignment3-Parent1";

class Safari extends Brrowser{

    //property

    //constructor

    //method

     override closeBrowser():void{
         console.log(`Close the ${this.browserName} with ${this.browserVersion}`);

    }

     readerMode():void{
           console.log("Use readerMode in the browser");
     }

      fullScreenMode():void{
         console.log("Use fullscreenMode in the browser");

      }
    
}
//object
let know3 = new Safari("Safari-overide", "44.56")
know3.closeBrowser()
know3.readerMode()
know3.fullScreenMode()

