const request = require("supertest");
const app = require("../src/app");

describe("Simple Express App", () => {
  it("GET / should return message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Bootcamp Platform OK");
  });

  it("GET /health should return 200", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
  });
});
