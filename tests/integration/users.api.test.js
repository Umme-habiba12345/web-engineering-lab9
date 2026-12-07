const request = require("supertest");
const createApp = require("../../src/app");
const UserService = require("../../src/services/UserService");
const InMemoryUserRepository = require("../helpers/InMemoryUserRepository");

describe("Users API Integration Tests", () => {
  let app;
  let userRepository;

  beforeEach(() => {
    userRepository = new InMemoryUserRepository();
    const userService = new UserService(userRepository);
    app = createApp(userService);
  });

  // Activity 2: GET /api/users status 200 aur array verification
  test("GET /api/users should return status 200 and an array", async () => {
    const response = await request(app).get("/api/users");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("POST /api/users should create a user", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({
        name: "Ali",
        email: "ali@example.com"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.name).toBe("Ali");
    expect(response.body.email).toBe("ali@example.com");
  });

  test("GET /api/users should return all users", async () => {
    await request(app)
      .post("/api/users")
      .send({
        name: "Ali",
        email: "ali@example.com"
      });

    const response = await request(app).get("/api/users");
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].name).toBe("Ali");
  });

  test("POST /api/users should reject missing information", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({
        email: "ali@example.com"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("Name and email are required");
  });

  test("POST /api/users should reject duplicate email", async () => {
    await request(app)
      .post("/api/users")
      .send({
        name: "Ali",
        email: "ali@example.com"
      });

    const response = await request(app)
      .post("/api/users")
      .send({
        name: "Ahmed",
        email: "ali@example.com"
      });

    expect(response.statusCode).toBe(409);
    expect(response.body.message).toBe("Email already exists");
  });
});