export abstract class BasePage{
   
    //properties

    //method - Implemented

      waitForPageLoad():void{

        console.log(`Waiting for page to load`);
        
       }

       getPageTitle():void{

        console.log(`Getting page title`);
        
       }
       
    //method - unImplemented
}


class concrete extends BasePage{       //child class "single inheritence" alias "concrete class"
 
    //implement the property      

    //implement the method
    
        
     }

//object

 let Results = new concrete
 //Results.getPageTitle()
 //Results.waitForPageLoad()



 