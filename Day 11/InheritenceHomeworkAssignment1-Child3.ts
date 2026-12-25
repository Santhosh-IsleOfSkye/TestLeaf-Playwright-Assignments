
import { Button } from "./InheritenceHomeworkAssignment1-Child1";
import { TextInput } from "./InheritenceHomeworkAssignment1-Child2";


function testComponents() {

    let Ex1 = new Button("Button") 
    let Ex2 = new TextInput("mind")

Ex1.click()
Ex2.enterText("health")

}

testComponents();