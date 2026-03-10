import { test, expect } from '@playwright/test';

test("first login then get info later post info of order id and then put and update info and later patch", async ({ request }) => {
    //Generating Token
    const contentTypeHeaders = { 'Content-Type': 'application/json' };
    const contentTypeHeaders2 = { 'Accept': 'application/json' }

    const dataBody = {
        "username": "admin",
        "password": "password123"
    }
    const response = await request.post("https://restful-booker.herokuapp.com/auth", { headers: contentTypeHeaders, data: dataBody })
    const responseJson = await response.json();
    console.log(responseJson);
    const responseToken = responseJson.token;

    //create booking and get booking id

    const bookingData = {

        "firstname": "Sonu",
        "lastname": "Gajendra Sah",
        "totalprice": 150,
        "depositpaid": false,
        "bookingdates": {
            "checkin": "2026-02-01",
            "checkout": "2026-02-02"
        },
        "additionalneeds": "Breakfast"
    }

    const bookingResponse = await request.post("https://restful-booker.herokuapp.com/booking",
        { headers: contentTypeHeaders, data: bookingData });

    const bookingResponseJson = await bookingResponse.json();
    console.log(bookingResponseJson);
    const bookingID = bookingResponseJson.bookingid;
    console.log(bookingID);


    //Now booking id is created now updating the info using put method

    const updateBookingBody = {

                            "firstname": "Sonu",
                            "lastname": "Gajendra Sah",
                            "totalprice": 200,
                            "depositpaid": false,
                            "bookingdates": {
                                "checkin": "2026-02-01",
                                "checkout": "2026-02-02"
                            },
                            "additionalneeds": "All Meals"

                        }
    const updateRepsonse = await request.put(
        `https://restful-booker.herokuapp.com/booking/${bookingID}`,
             {
                headers:{
                    'Content-Type': 'application/json',
                    'Accept' : 'application/json',
                    'Cookie' : `token=${responseToken}`
                },
                data : updateBookingBody
            })
     const updateResponseJson =  await   updateRepsonse.json();

    console.log(updateResponseJson);

    expect(updateResponseJson.totalprice).toBe(200);
    expect(updateRepsonse.status()).toBe(200);  
    expect(updateResponseJson.additionalneeds).toBe("All Meals");
    
    //Updating patch info
    const PatchBodyData = {
        "firstname" : "Sonu",
        "lastname" : "Sah"
    }

    const patchResponse = await request.patch(
        `https://restful-booker.herokuapp.com/booking/${bookingID}`,
        {headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${responseToken}`
        },
            data: PatchBodyData
        })
    
    const patchResponseJson = await patchResponse.json();
    console.log(patchResponseJson);
    expect(patchResponseJson.firstname).toBe("Sonu");
    expect(patchResponseJson.lastname).toBe("Sah")


    //deleting the info

    const deleteResponse = await request.delete(
                `https://restful-booker.herokuapp.com/booking/${bookingID}`,{
                    headers :{
                            'Content-Type': 'application/json',
                            'Cookie' :`token=${responseToken}`
                    }
                });
    
    expect(deleteResponse.status()).toBe(201);
    
        

});