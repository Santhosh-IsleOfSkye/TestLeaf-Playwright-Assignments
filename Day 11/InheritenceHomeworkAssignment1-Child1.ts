import { WebComponent } from "./InheritenceHomeworkAssignment1-Parent1"

export class Button extends WebComponent{

    //property

    // constructor

    //method
       override click():void{
       super.click()   // calls the parent class method here
       console.log(`Override action is used for ${this.selector}`)
}
}
//object
//if constructor is followed in parent class, then passing arugment is must in child class
 let Learning1 = new Button("Button") 
 Learning1.click()
 console.log(Learning1.selector)
