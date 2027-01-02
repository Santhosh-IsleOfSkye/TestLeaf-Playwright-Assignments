import {expect, test} from "@playwright/test"

//exposed globally
let accesstoken:any
let instanceurl:any
let tokentype:any
let OpportunityID:any


//To run the tests in serial order as CURD got multiple tests in this file:
test.describe.serial('create Opportunity using PW API',async()=>{

//1.Generate OAuth - Access Token
test('Salesforce OAuth Token', async({request})=>{

//serialization (object to JSON) - Preparing the request body.
 let responseBody = await request.post("https://orgfarm-a51ecda107-dev-ed.develop.my.salesforce.com/services/oauth2/token",
{
        headers : {

            "Content_type": "application/x-www-form-urlencoded"
        },

        form : {

            "grant_type": "client_credentials",
            "client_id": "3MVG9HtWXcDGV.nFE5OuxFstsTdi2OBRdH7KqnLG19HGVv.90bflf68LitSzC6ilQD1gmHUyfIXhFsSwz0R5i",
            "client_secret": "F008276B9DD7279A7ECDAA7C4F0E0ACF2465AE079963FEBB6F1D7B80D3490D56"
        
        }
  
})

    //de-serializatio (JSON to Object) - Processing the response body.

   let tokenResponse  = await responseBody.json()  //responseBody contains the HTTP response from Salesforce.
                                                   //.json() converts the JSON response into a JavaScript object.
   console.log(tokenResponse)

   expect(responseBody.status()).toBe(200)
   console.log(responseBody.status())

   expect(responseBody.statusText()).toBe("OK")
   console.log(responseBody.statusText())
   

   //Re-use the object(tokenResponse) it for the other tests to follow

   accesstoken = tokenResponse.access_token  //extract individual values from that object.
   console.log(accesstoken);
   

   instanceurl = tokenResponse.instance_url   //extract individual values from that object.
   console.log(instanceurl);
   

   tokentype = tokenResponse.token_type    //extract individual values from that object.
   console.log(tokentype);
       
})

//2. Create Opportunity in SalesForce
test('create Opportunity',async ({request}) => {


let responseBody=await request.post(`${instanceurl}/services/data/v59.0/sobjects/Opportunity`,

{
    headers:{


        "Content-Type":"application/json",
                       //Bearer Token
        "Authorization":`${tokentype} ${accesstoken}`
    },

    data:{

        
"Name": "Ramprasad",
"CloseDate": "2027-01-13",
"StageName": "Prospecting"


}

})

 let OpportunityResponse=await responseBody.json()
 console.log(OpportunityResponse)

    expect(responseBody.status()).toBe(201)
     console.log(responseBody.status());
     
     expect(responseBody.statusText()).toBe("Created")
     console.log(responseBody.statusText());

    OpportunityID =OpportunityResponse.id
    console.log(OpportunityID);
       
})

// 3. Update Opportunity 
test('update Opportunity ',async ({request}) => {


let responseBody=await request.patch(`${instanceurl}/services/data/v59.0/sobjects/Opportunity/${OpportunityID}`,

{
    headers:{


        "Content-Type":"application/json",
                       //Bearer Token
        "Authorization":`${tokentype} ${accesstoken}`
    },

    data:{
    
  "Type": "New Customer",
  "StageName": "Prospecting"

}

})
//salesforce patch will not have response body-204 No Content
    expect(responseBody.status()).toBe(204)
     console.log(responseBody.status());
     
     expect(responseBody.statusText()).toBe("No Content")
     console.log(responseBody.statusText());


})

//4. Retrieve all Opportunities
test('fetch all Opportunities',async ({request}) => {


let responseBody=await request.get(`${instanceurl}/services/data/v59.0/sobjects/Opportunity/${OpportunityID}`,

{
    headers:{


        "Content-Type":"application/json",
                       //Bearer Token
        "Authorization":`${tokentype} ${accesstoken}`,

        "Params": "q:SELECT Id, Name, StageName, Type, CloseDate FROM Opportunity"
    }


})

 let OpportunityResponse=await responseBody.json()
 console.log(OpportunityResponse)

    expect(responseBody.status()).toBe(200)
     console.log(responseBody.status());
     
     expect(responseBody.statusText()).toBe("OK")
     console.log(responseBody.statusText());
       
})

//5. Delete Opportuniy
test('Delete 1st Opportunity only',async ({request}) => {


let responseBody=await request.delete(`${instanceurl}/services/data/v59.0/sobjects/Opportunity/006fj00000TF16LAAT`,

{
    headers:{


        "Content-Type":"application/json",
                       //Bearer Token
        "Authorization":`${tokentype} ${accesstoken}`
    }


})

//salesforce delete will not have response body-204 No Content

    expect(responseBody.status()).toBe(204)
     console.log(responseBody.status());
     
     expect(responseBody.statusText()).toBe("No Content")
     console.log(responseBody.statusText());

})

})