const {test, expect} = require('@playwright/test');
const {DatabaseClient} =  require('../../dbUtils/dbClient');

test.describe('API and database verification', () =>
{
    let db;

    test.beforeAll(async () =>
    {
        db = new DatabaseClient();
        await db.teardownTestTables();
        await db.setupTestTables();
        // await db.clearTableData()
    });

    test.afterAll(async () =>
    {
        // await db.clearTableData()
        await db.teardownTestTables();
        await db.disconnect();
    });

    test('Verify API data against database', async ({request}) =>
    {
        const userId = 1;

        // api request getting user data from jsonplaceholder
        const response = await request.get(`https://jsonplaceholder.typicode.com/users/${userId}`);
        expect(response.ok()).toBeTruthy();

        // data recieved and interpreted by JS, deserializes to a JS object for script to read
        const apiUser = await response.json();

        //helper takes the variables and sends it to sql and writes to the driver file (to the db)
        await db.insertUser(apiUser.id, apiUser.username);

        //query the file(db), compares the db data to the API 
        const dbUser = await db.getUserById(userId);
        console.log('===========================================');
        console.log(dbUser);
        console.log('===========================================');

        expect(dbUser).toBeDefined();
        expect(dbUser.username).toBe(apiUser.username);
    });
})