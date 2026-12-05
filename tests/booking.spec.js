const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { DateTime } = require('luxon');

test('Create Booking with Dynamic Request Body', async ({ request }) => {

    // Generate Dynamic Test Data
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({ min: 100, max: 10000 });

    const checkInDate = DateTime.now().toFormat('yyyy-MM-dd');
    const checkOutDate = DateTime.now()
        .plus({ days: 1 })
        .toFormat('yyyy-MM-dd');

    // Dynamic Request Body
    const requestBody = {
        firstname: firstName,
        lastname: lastName,
        totalprice: totalPrice,
        depositpaid: true,
        bookingdates: {
            checkin: checkInDate,
            checkout: checkOutDate
        },
        additionalneeds: 'super bowls'
    };

    // POST Request
    const response = await request.post(
        'https://restful-booker.herokuapp.com/booking',
        {
            data: requestBody
        }
    );

    // Validate Status Code
    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log(responseBody);

    // Response Validation
    expect(responseBody.booking.firstname)
        .toBe(requestBody.firstname);

    expect(responseBody.booking.lastname)
        .toBe(requestBody.lastname);

    expect(responseBody.booking.totalprice)
        .toBe(requestBody.totalprice);

    expect(responseBody.booking.depositpaid)
        .toBe(requestBody.depositpaid);

    expect(responseBody.booking.bookingdates.checkin)
        .toBe(requestBody.bookingdates.checkin);

    expect(responseBody.booking.bookingdates.checkout)
        .toBe(requestBody.bookingdates.checkout);
});