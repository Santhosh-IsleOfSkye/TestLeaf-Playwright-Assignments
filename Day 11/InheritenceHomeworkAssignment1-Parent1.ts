export class WebComponent{

    //property

    selector:string = "Apple"

    //constructor

    constructor(Receive:string){
        this.selector = Receive    //Hint: selector picks "Orange" from object over "Apple" from property 

    }

    //method

    click():void{
        console.log(`Click action is used for ${this.selector}`)

    }

    focus(){

        console.log(`Focus action is used for ${this.selector}`);
        

    }

}
   let Learning = new WebComponent("Orange")
   Learning.click()
   Learning.focus()
   console.log(Learning.selector)