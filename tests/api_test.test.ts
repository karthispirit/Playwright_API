import {test, expect } from "@playwright/test";



test("Post api request", async ({request})=>{

    const _response = await request.post("https://gorest.co.in/public/v3/users")

    expect(_response.status()).toBe(201)
    console.log(_response.json())
})

test("Get API request",async({request})=>{

    const _response = await request.get("https://gorest.co.in/public/v3/users" , {
        params:{
            'page[size]' : 10,
            //'filter[email]' : 'karthispirit1@example.com' 
            
        }
    } );

    expect(_response.ok()).toBeTruthy;
    expect(_response.status()).toBe(200);


    // const respose_body = await _response.body()
    // console.log(respose_body)

   
    // const responseJson = await _response.json();
    // console.log(responseJson);

    // const users = responseBody.data.map(({ id, email }: { id: string; email: string }) => ({ id, email }));
    // console.log(users);

    // const resposeHeaders = _response.headers();
    // console.log(resposeHeaders)

    const resposeHeadersArray = _response.headersArray();
    console.log(resposeHeadersArray)
    

})

