
const request = require("supertest");
const app = require("../index");

describe("Workout Tracker API Tests", () => {

    test("GET / should return success response", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("success");
        expect(response.body.message).toBe(
            "Workout Tracker app started successfully"
        );
    });

});
