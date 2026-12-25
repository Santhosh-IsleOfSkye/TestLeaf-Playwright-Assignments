export class Brrowser{

    //property

    browserName:string
    browserVersion:string

    //constructor
    constructor(browserName:string, browserVersion:string){
        this.browserName = browserName
        this.browserVersion = browserVersion

    }

    //method
    openURL():void{
       console.log("Open the browser URL");
       
    }

    closeBrowser():void{
         console.log("Close the browser URL");

    }
    
    navigateBack():void{
      console.log("Navigate the browser to previous page");
    }

}
//object
  let know = new Brrowser("Chrome", "23.45")
console.log(know.browserName);
console.log(know.browserVersion);

