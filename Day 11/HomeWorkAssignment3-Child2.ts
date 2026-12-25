import { Brrowser } from "./HomeWorkAssignment3-Parent1";

class Edge extends Brrowser {

    //property

    //constructor

    //method

     override navigateBack():void{
      console.log(`Navigate the ${this.browserName} with ${this.browserVersion}`);
     }

    takeSnap():void {
     console.log("Take snapshot of the results");
    }

    clearCookies():void{
        console.log("Clear Cookies of the browser");

    }
    
}
//object
let know2 = new Edge("Edge-overide", "88.00")
know2.clearCookies()
know2.takeSnap()
know2.navigateBack()