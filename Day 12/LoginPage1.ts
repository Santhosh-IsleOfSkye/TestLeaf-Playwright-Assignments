//HomeWork Assignment # 2: Day 12 

import {Page} from "@playwright/test" 

 export class LoginPage{

//property
page:Page // 'page' is a class property (user defined) whose type 'Page' (green) is imported from Playwright


//constructor - to pass page reference

constructor(PlaywrightPageFixture:Page){  // PlaywrightPageFixture is constructor's parameter & receives the actual "browser-page-object" from your .spec file.
this.page = PlaywrightPageFixture //this.page receives the construtor parameter value
}

// method 

async loadUrl(url:string){

    await this.page.goto(url)
}

async logincredentials(username:string, password:string){

    await this.page.getByRole('textbox', { name: 'Email' }).fill(username)
     await this.page.getByRole("button", { name: "Continue" }).click();
     await this.page.locator("//input[@type='password']").fill(password);
     await this.page.getByText("Log In", { exact: true }).click();
}

 }
//object
  



