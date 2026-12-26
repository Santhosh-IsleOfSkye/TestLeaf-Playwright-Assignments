//HomeWork Assignment # 2: Day 12 

import { LoginPage } from "./LoginPage1";

export class HomePage extends LoginPage{

//property


//constructor


//method
async clickAppLauncher(){
await this.page.getByRole("button", { name: "App Launcher" }).click();
}

async clickViewAll(){
await this.page.getByRole("button", { name: "View All Applications" }).click();
}

async SearchLeads(value:string){
 await this.page.getByRole("combobox", { name: "Search apps or items..." }).fill(value);

}

async clickLeads(){
 await this.page.getByRole("link", { name: "Leads" }).click();
}

}
//object









