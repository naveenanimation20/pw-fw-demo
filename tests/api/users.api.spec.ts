import { test, expect } from '../../src/fixtures/apiFixtures';

const TOKEN = process.env.API_TOKEN!;
const AUTH_HEADER = { Authorization: `Bearer ${TOKEN}` };

let userId: number;

test.describe.serial("Users API Tests", () => {

    test("GET - get all users", async ({ apiHelper }) => {
        const response = await apiHelper.get("/public/v2/users", AUTH_HEADER);
        expect(response.status).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);
    });

    test("POST - create a user", async ({ apiHelper }) => {
        const userData = {
            name: "Naveen PW",
            email: `automation_${Date.now()}@open.com`,
            gender: "male",
            status: "active",
        };

        const response = await apiHelper.post("/public/v2/users", userData, AUTH_HEADER);
        expect(response.status).toBe(201);
        expect(response.body.name).toBe(userData.name);
        userId = response.body.id;
        console.log("Created user ID:", userId);
    });

    test("PUT - update user", async ({ apiHelper }) => {
        const updateData = {
            name: "Naveen Updated",
            status: "inactive",
        };

        const response = await apiHelper.put(`/public/v2/users/${userId}`, updateData, AUTH_HEADER);
        expect(response.status).toBe(200);
        expect(response.body.name).toBe("Naveen Updated");
    });

    test("DELETE - delete user", async ({ apiHelper }) => {
        const response = await apiHelper.delete(`/public/v2/users/${userId}`, AUTH_HEADER);
        expect(response.status).toBe(204);
    });
});
