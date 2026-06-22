
//npm install ajv
import { test, expect } from '../../src/fixtures/apiFixtures';
import Ajv from 'ajv';

const TOKEN = process.env.API_TOKEN!;
const AUTH_HEADER = { Authorization: `Bearer ${TOKEN}` };

// Setup AJV
const ajv = new Ajv();

// Define JSON schemas
const UserSchema = {
    "type": "object",
    "properties": {
        "id": {
            "type": "number"
        },
        "name": {
            "type": "string"
        },
        "email": {
            "type": "string"
        },
        "gender": {
            "type": "string"
        },
        "status": {
            "type": "string"
        }
    },
    "required": [
        "id",
        "name",
        "email",
        "gender",
        "status"
    ]
};

const UsersArraySchema = {
    type: "array",
    items: UserSchema,
};

test.describe("Schema Validation Tests", () => {

    test("GET - single user schema validation", async ({ apiHelper }) => {
        const userData = {
            name: "Schema Test",
            email: `automation_${Date.now()}@open.com`,
            gender: "male",
            status: "active",
        };
        const createResponse = await apiHelper.post("/public/v2/users", userData, AUTH_HEADER);
        const userId = createResponse.body.id;

        const response = await apiHelper.get(`/public/v2/users/${userId}`, AUTH_HEADER);
        expect(response.status).toBe(200);

        const validate = ajv.compile(UserSchema);
        const isValid = validate(response.body);

        if (!isValid) console.log("Errors:", validate.errors);
        expect(isValid).toBeTruthy();
    });

    test("GET - users array schema validation", async ({ apiHelper }) => {
        const response = await apiHelper.get("/public/v2/users", AUTH_HEADER);
        expect(response.status).toBe(200);

        const validate = ajv.compile(UsersArraySchema);
        const isValid = validate(response.body);

        if (!isValid) console.log("Errors:", validate.errors);
        expect(isValid).toBeTruthy();
    });

    test("POST - response schema after creation", async ({ apiHelper }) => {
        const userData = {
            name: "Schema Post Test",
            email: `automation_${Date.now()}@open.com`,
            gender: "female",
            status: "active",
        };

        const response = await apiHelper.post("/public/v2/users", userData, AUTH_HEADER);
        expect(response.status).toBe(201);

        const validate = ajv.compile(UserSchema);
        const isValid = validate(response.body);

        if (!isValid) console.log("Errors:", validate.errors);
        expect(isValid).toBeTruthy();
    });
});