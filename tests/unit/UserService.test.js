const UserService = require("../../src/services/UserService");
const InMemoryUserRepository = require("../helpers/InMemoryUserRepository");

describe("UserService Unit Tests", () => {
  let userRepository;
  let userService;

  beforeEach(() => {
    userRepository = new InMemoryUserRepository();
    userService = new UserService(userRepository);
  });

  test("should create a new user", async () => {
    const user = await userService.createUser({
      name: "Ali",
      email: "ali@example.com"
    });

    expect(user).toEqual({
      id: 1,
      name: "Ali",
      email: "ali@example.com"
    });
  });

  // Activity 1: Uppercase email ko lowercase mein convert karna
  test("should convert uppercase email to lowercase when creating a user", async () => {
    const user = await userService.createUser({
      name: "Ahmed",
      email: "AHMED@EXAMPLE.COM"
    });

    expect(user.email).toBe("ahmed@example.com");
  });

  test("should reject user creation without a name", async () => {
    await expect(
      userService.createUser({
        email: "ali@example.com"
      })
    ).rejects.toThrow("Name and email are required");
  });

  test("should not allow duplicate email addresses", async () => {
    await userService.createUser({
      name: "Ali",
      email: "ali@example.com"
    });

    await expect(
      userService.createUser({
        name: "Ahmed",
        email: "ali@example.com"
      })
    ).rejects.toThrow("Email already exists");
  });

  test("should return all users", async () => {
    await userService.createUser({
      name: "Ali",
      email: "ali@example.com"
    });
    await userService.createUser({
      name: "Ahmed",
      email: "ahmed@example.com"
    });

    const users = await userService.getAllUsers();
    expect(users).toHaveLength(2);
  });
});