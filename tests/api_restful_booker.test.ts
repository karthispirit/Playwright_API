import {test, expect, request} from '@playwright/test'

test.skip("Get API request",async ({request})=>{

    const respose = await request.get("https://restful-booker.herokuapp.com/booking/1")

    const responseJson = await  respose.json();
    console.log(responseJson)

} )


test.skip("post API auth request", async({request})=>{

    const authData={
        "username" : "admin",
        "password" : "password123"
    }
    const response = await request.post("https://restful-booker.herokuapp.com/auth",
        {headers:{"Content-Type": "application/json"},data:authData})

        expect(response.status()).toBe(200);
        console.log(response.status());
        console.log(await response.json());

})

test("Post Api create book", async ({request})=>{

    const bookData = {
        "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
    }

    const reponse_book = await request.post("https://restful-booker.herokuapp.com/booking", {
        headers: { 'Content-Type': 'application/json'},data:bookData}
    )

    console.log(reponse_book.status());
    console.log(await reponse_book.json())
})

