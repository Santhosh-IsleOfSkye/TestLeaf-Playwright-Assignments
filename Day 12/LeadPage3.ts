//HomeWork Assignment # 2: Day 12 

import { expect } from "@playwright/test";
import { HomePage } from "./HomePage2";

export class LeadPage extends HomePage{

//property


//constructor


//method

async clickNew(){
  await this.page.getByRole('button', { name: 'New' }).click()
}

async fillMandatorydetails(LastName:string,Company:string){

   await this.page.getByRole('combobox', { name: 'Salutation' }).click()
  await this.page.getByRole('option', { name: 'Mr.', exact: true }).click()

   await this.page.getByRole('textbox', { name: 'Last Name' }).fill(LastName)

   await this.page.getByRole('textbox', { name: 'Company' }).fill(Company)

   await this.page.getByRole('combobox', { name: 'Lead Status' }).click()
   await this.page.getByRole('option', { name: 'Working - Contacted' }).click()
}

async clickSave(){
await this.page.getByRole('button', { name: 'Save', exact: true }).click()

}

async verifyLead(lastName: string){
 await this.page.locator('[name="primaryField"]').innerText()
 console.log(await this.page.locator('[name="primaryField"]').innerText())
 let verification = this.page.locator('[name="primaryField"]')
 await expect(verification).toContainText(lastName)

}

}
//object


   