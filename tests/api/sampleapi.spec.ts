// import { test, expect } from '@playwright/test';

// //let AUTH_HEADER;
// const AUTH_HEADER = { Authorization: `Bearer d0bf1714ac04c10dd2982e009d2dffe694a8e0b53af518cb7370e41e046a72f6` };

// test.describe('CRUD API Tests', () => {

//     // test.beforeEach(async ({ }) => {
//     //     const AUTH_HEADER = { Authorization: `Bearer d0bf1714ac04c10dd2982e009d2dffe694a8e0b53af518cb7370e41e046a72f6` };
//     // })

//     test('get user', async ({ request }) => {
//         let response = await request.get('https://gorest.co.in/public/v2/users/8501760', {
//             headers: AUTH_HEADER
//         });
//         console.log(response);
//         expect(response.status()).toBe(200);
//         let jsonText = await response.text();
//         console.log(jsonText);

//         let jsonBody = await response.json();
//         console.log(jsonBody);
//         console.log(jsonBody.id, jsonBody.name);

//         expect(jsonBody.name).toBe("Naveen PW");

//         expect(response.headers()["content-type"]).toContain("application/json");
//         expect(response.headers()["cache-control"]).toBeDefined();

//     });


//     test('create user', async ({ request }) => {
//         const userData = {
//             name: "Naveen PW",
//             email: `automation_${Date.now()}@open.com`,
//             gender: "male",
//             status: "active",
//         };
//         let response = await request.post('https://gorest.co.in/public/v2/users', {
//             data: userData,
//             headers: AUTH_HEADER
//         });
//         //console.log(response);
//         expect(response.status()).toBe(201);
//         let jsonBody = await response.json();
//         console.log(jsonBody.id, jsonBody.name);
//     });


//     test('update user', async ({ request }) => {
//         const userData = {
//             status: "inactive",
//         };
//         let response = await request.put('https://gorest.co.in/public/v2/users/8496183', {
//             data: userData,
//             headers: AUTH_HEADER
//         });
//         //console.log(response);
//         expect(response.status()).toBe(200);
//         let jsonBody = await response.json();
//         console.log(jsonBody);
//         console.log(jsonBody.id, jsonBody.name);
//     });


//     test('delete user', async ({ request }) => {
//         let response = await request.delete('https://gorest.co.in/public/v2/users/8496183', {
//             headers: AUTH_HEADER
//         });
//         console.log(response);
//         expect(response.status()).toBe(204);
//     });

// });



// test('intercept and log requests', async ({ page }) => {
//     // ** = wildcard, matches ALL URLs
//     await page.route('**/*', async (route) => {
//         console.log('Intercepted:', route.request().method(), route.request().url());
//         await route.continue();  // let it go through
//         //route.continue() matlab: "intercept kar liya, ab original request jaane do".
//     });

//     await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
// });


// test('verify mock fires — direct fetch approach', async ({ page }) => {
//     let interceptedCount = 0;

//     await page.route('**/public/v2/users', async (route) => {
//         interceptedCount++;
//         console.log('Intercepted:', route.request().url());

//         await route.fulfill({
//             status: 200,
//             contentType: 'application/json',
//             body: JSON.stringify([
//                 { id: 1, name: 'Naveen', email: 'naveen@nal.com', status: 'active' },
//                 { id: 2, name: 'Tom', email: 'Tom@nal.com', status: 'active' }
//             ])
//         });
//     });

//     // Pehle koi page khol (about:blank bhi chalega — bas browser context chahiye)
//     await page.goto('https://example.com');

//     // Ab tu khud fetch kar browser ke andar
//     const result = await page.evaluate(async () => {
//         const res = await fetch('https://example.com/public/v2/users');
//         return await res.json();
//     });

//     console.log('Got from "API":', result);

//     // YE ASSERTIONS PASS HONGE — kyunki mock fire hua tha
//     expect(interceptedCount).toBe(1);
//     expect(result).toHaveLength(2);
//     expect(result[0].name).toBe('Naveen');
// });




// //intercept then mocking with web url:
// test("mock search API - return fake products", async ({ page }) => {
//     const fakeProducts = [
//         { name: "Fake MacBook Pro", price: "$999" },
//         { name: "Fake iPhone 20", price: "$499" },
//     ];

//     // intercept the API call that OpenCart makes internally
//     await page.route("**/index.php?route=product/search*", (route) => {
//         route.fulfill({
//             status: 200,
//             contentType: "application/json",
//             body: JSON.stringify(fakeProducts),
//         });
//     });

//     // go to real app — when it calls search API internally, mock kicks in
//     await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=product/search&search=macbook");

//     // Ab tu khud fetch kar browser ke andar
//     const result = await page.evaluate(async () => {
//         const res = await fetch('https://naveenautomationlabs.com/opencart/index.php?route=product/search&search=macbook');
//         return await res.json();
//     });

//     console.log('Got from "API":', result);

// });


// //intercept then mocking with API URL
// test("mock GET users - gorest", async ({ page }) => {
//     const fakeUsers = [
//         { id: 1, name: "Fake User 1", email: "fake1@test.com" },
//         { id: 2, name: "Fake User 2", email: "fake2@test.com" },
//     ];

//     await page.route("**/public/v2/users", (route) => {
//         route.fulfill({
//             status: 200,
//             contentType: "application/json",
//             body: JSON.stringify(fakeUsers),
//         });
//     });

//     // go to real page — API call gets intercepted
//     await page.goto("https://gorest.co.in/public/v2/users");


//     // Ab tu khud fetch kar browser ke andar
//     const result = await page.evaluate(async () => {
//         const res = await fetch('https://gorest.co.in/public/v2/users');
//         return await res.json();
//     });

//     console.log('Got from "API":', result);


//     // verify fake data is shown
//     const content = await page.textContent("body");
//     console.log(content);
//     expect(content).toContain("Fake User 1");
// });