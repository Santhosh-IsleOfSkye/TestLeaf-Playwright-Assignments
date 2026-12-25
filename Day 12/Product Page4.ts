import { BasePage } from "./Abstract BasePage2";
import { PageRules } from "./Interface PageRules1";


class ProductPage extends BasePage implements PageRules{

    //property

    //method
    verifyPage():void{

        console.log("Product Page Verified");
     }


     searchProduct():void{

        console.log("SearchProduct is Verified");
     }

    addToCart():void{

        console.log("addToCart is Verified");

      }

}
//object
  let Results2  = new ProductPage
  Results2.verifyPage()
  Results2.searchProduct()
  Results2.addToCart()
  