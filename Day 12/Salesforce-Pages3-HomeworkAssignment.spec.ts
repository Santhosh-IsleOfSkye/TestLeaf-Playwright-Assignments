//Multilevel Inheritence (Homework Assignment Day # 12)
//classes could be found in Pages3-Salesforce folder

import test from "@playwright/test"
import { LeadPage } from "../Pages3-Salesforce/LeadPage3"


test('create lead using pom',async ({page}) => {

//Tester Created object for "Pages3-Salesforce folder LeadPage file" to explain fully starting from LoginPage to LeadPage
let Salesforce = new LeadPage (page)      

//login page
await Salesforce.loadUrl("https://login.salesforce.com/")
await Salesforce.logincredentials("santhosh.capricorn@gmail.com", "London@2017")


//Home page
await Salesforce.clickAppLauncher()
await Salesforce.clickViewAll()
await Salesforce.SearchLeads("Leads")
await Salesforce.clickLeads()

//Lead page 
await Salesforce.clickNew()
await Salesforce.fillMandatorydetails("Thomson", "Reuters")
await Salesforce.clickSave()
await Salesforce.verifyLead("Thomson")
    
}
)