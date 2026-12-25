import { WebComponent } from "./InheritenceHomeworkAssignment1-Parent1";

export class TextInput extends WebComponent{

//property

  value:string = ""
   

//constructor

//method

enterText(text: string):void {
    console.log(`Fruit is good for body & ${text}`);
    this.value = text   // property (value) is assigned with a value (health) passed from argument
}
}

//object
   let Learning2 = new TextInput("mind")
   Learning2.enterText("health")
   console.log(Learning2.value)