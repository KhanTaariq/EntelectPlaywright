import{test, expect} from '@playwright/test';
const bookingData = require('../../testDataFixtures/bookingData.json');

test('Create booking', async ({request}) =>
{
    const response = await request.post('/booking',
        {
            data: bookingData
        });
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.booking.firstname).toBe(bookingData.firstname);

});

