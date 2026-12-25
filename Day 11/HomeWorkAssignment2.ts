import { log } from "console";

class Order{

    //property

    productName:string 
    OrderID:string 
    price:number

    //constructor

    constructor(productName:string, orderID:string, price:number) {
    this.productName = productName
    this.OrderID = orderID
    this.price = price
    console.log(`Order created successfully for ${this.productName} for ${this.OrderID} with ${this.price}`);
}

    //method

     placeOrder():void{
        console.log("Order placed for iPhone 16 with order id ORD123");
        
     }

     cancelOrder(){
        console.log("Order cancelled for iPhone 16");
        
        
     }
    
}
//object

let order1 = new Order("iPhone 16","ORD123",85000)
console.log(order1.OrderID)
console.log(order1.price)
console.log(order1.productName)
order1.placeOrder()
order1.cancelOrder()
