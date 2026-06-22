import { test, expect } from '../../src/fixtures/apiFixtures';

const TOKEN = process.env.API_TOKEN!;
const AUTH_HEADER = { Authorization: `Bearer ${TOKEN}` };

// helper — create a fresh user
async function createUser(apiHelper: any) {
    const userData = {
        name: "Test User",
        email: `automation_${Date.now()}_${Math.random().toString(36).substring(2, 6)}@open.com`,
        gender: "male",
        status: "active",
    };
    const response = await apiHelper.post("/public/v2/users", userData, AUTH_HEADER);
    expect(response.status).toBe(201);
    return response.body;
}

// Test 1: Create + Verify
test("POST - create user and verify", async ({ apiHelper }) => {
    // create
    const user = await createUser(apiHelper);

    // verify — GET by id
    const response = await apiHelper.get(`/public/v2/users/${user.id}`, AUTH_HEADER);
    expect(response.status).toBe(200);
    expect(response.body.name).toBe("Test User");
    expect(response.body.status).toBe("active");
});

// Test 2: Create + Update + Verify
test("PUT - update user and verify", async ({ apiHelper }) => {
    // create
    const user = await createUser(apiHelper);
    console.log('user id', user.id);

    // update
    const updateData = { name: "Updated User", status: "inactive" };
    const updateResponse = await apiHelper.put(`/public/v2/users/${user.id}`, updateData, AUTH_HEADER);
    expect(updateResponse.status).toBe(200);

    // verify — GET by id
    const getResponse = await apiHelper.get(`/public/v2/users/${user.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.name).toBe("Updated User");
    expect(getResponse.body.status).toBe("inactive");
});

// Test 3: Create + Delete + Verify
test("DELETE - delete user and verify", async ({ apiHelper }) => {
    // create
    const user = await createUser(apiHelper);

    // delete
    const deleteResponse = await apiHelper.delete(`/public/v2/users/${user.id}`, AUTH_HEADER);
    expect(deleteResponse.status).toBe(204);

    // verify — GET should return 404
    const getResponse = await apiHelper.get(`/public/v2/users/${user.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(404);
});

// Test 4: Create + Patch partial update + Verify
test("PATCH - partial update user and verify", async ({ apiHelper }) => {
    // create
    const user = await createUser(apiHelper);

    // partial update — only name
    const patchData = { name: "Patched User" };
    const patchResponse = await apiHelper.put(`/public/v2/users/${user.id}`, patchData, AUTH_HEADER);
    expect(patchResponse.status).toBe(200);

    // verify — name changed, status unchanged
    const getResponse = await apiHelper.get(`/public/v2/users/${user.id}`, AUTH_HEADER);
    expect(getResponse.status).toBe(200);
    expect(getResponse.body.name).toBe("Patched User");
    expect(getResponse.body.status).toBe("active"); // unchanged
});