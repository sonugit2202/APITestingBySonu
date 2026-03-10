import { test, expect } from '@playwright/test'
test("Post request ", async ({ request }) => {
    const postHeader = {'Content-Type' : 'application/json'};
    const authData = {
        "username": "admin",
        "password": "password123"
    }
    const responseAPI = 
            await request.post("https://restful-booker.herokuapp.com/auth",{headers : postHeader, data : authData})
    const json = await responseAPI.json();
    console.log(json);
    console.log(responseAPI.status());
    expect(json.token).not.toBeNull();
});


test("Post call example with Booking ID", async({request})=>{

        const bookingData = {
                    "firstname" : "Sonu",
                    "lastname" : "Kumar",
                    "totalprice" : 300,
                    "depositpaid" : true,
                    "bookingdates" : {
                        "checkin" : "2026-01-01",
                        "checkout" : "2026-02-01"
                    },
                    "additionalneeds" : "Lunch"
                };
        const createBookingHeader = {'Content-Type': 'application/json'}
        const createBookingResponse = await request.post("https://restful-booker.herokuapp.com/booking",
                                         {headers: createBookingHeader, data :bookingData});

        const jsonBody = await createBookingResponse.json();
        console.log(jsonBody);
        console.log(createBookingResponse.status())
        expect(jsonBody.bookingid).not.toBeNull();
        expect(jsonBody.booking.firstname).toBe('Sonu')
    
})