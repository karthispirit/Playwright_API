import {test, expect, request } from '@playwright/test'

//API demo code -test code
test("api test requests" , async ({request})=> {

    const authData = {
    "username" : "admin",
    "password" : "password123"
    }
    const resonseAuth = await request.post("https://restful-booker.herokuapp.com/auth", 
        {headers: {'Content-Type': 'application/json'}, data:authData})
        console.log(await resonseAuth.json())
        const tokenData = await resonseAuth.json()
        const token =tokenData.token;
    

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
    const responseBook = await request.post("https://restful-booker.herokuapp.com/booking",
         {headers: {'Content-Type': 'application/json'},data:bookData})

         const bookIdJson = await responseBook.json()

         console.log(bookIdJson.bookingid)
         console.log(bookIdJson);
         const bookId = bookIdJson.bookingid
    
        const updateBookData = {
            "firstname" : "James",
            "lastname" : "Brown",
            "totalprice" : 222,
            "depositpaid" : true,
            "bookingdates" : {
                "checkin" : "2018-01-01",
                "checkout" : "2019-01-01"
             },
            "additionalneeds" : "Dinner"
            }

         const responsePut = await request.put("https://restful-booker.herokuapp.com/booking/" + bookId,
            {headers :{'Content-Type': 'application/json',
            'Accept': 'application/json', 'Cookie': 'token=' +token},data:updateBookData })
            
            const responseData = await responsePut.json();
            console.log(responseData)

            expect(responseData.firstname).toBe(updateBookData.firstname)

             const patchBookData = {
            
            "lastname" : "Brown_Jr"
            }

            const responsePatch = await request.patch("https://restful-booker.herokuapp.com/booking/" + bookId,
                {headers :{'Content-Type': 'application/json',
            'Accept': 'application/json', 'Cookie': 'token=' +token},data:patchBookData })

            const patchData = await responsePatch.json();
            console.log(patchData)


    })
