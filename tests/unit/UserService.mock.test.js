const UserService = require("../../src/services/UserService");

describe("UserService with Mock Repository", () => {
  let userRepository;
  let userService;

  beforeEach(() => {
    userRepository = {
      findByEmail: jest.fn(),
      create: jest.fn()
    };
    userService = new UserService(userRepository);
  });

  test("should create a user using the mocked repository", async () => {
    userRepository.findByEmail.mockResolvedValue(null);
    userRepository.create.mockResolvedValue({
      id: 1,
      name: "Ali",
      email: "ali@example.com"
    });

    const result = await userService.createUser({
      name: "Ali",
      email: "ali@example.com"
    });

    expect(userRepository.findByEmail).toHaveBeenCalledWith("ali@example.com");
    expect(userRepository.create).toHaveBeenCalledWith({
      name: "Ali",
      email: "ali@example.com"
    });
    expect(result.id).toBe(1);
  });

  test("should not create a user if email already exists", async () => {
    userRepository.findByEmail.mockResolvedValue({
      id: 1,
      name: "Ali",
      email: "ali@example.com"
    });

    await expect(
      userService.createUser({
        name: "Ahmed",
        email: "ali@example.com"
      })
    ).rejects.toThrow("Email already exists");

    expect(userRepository.create).not.toHaveBeenCalled();
  });

  // Activity 3: Simulated database failure test
  test("should handle database failure when checking email", async () => {
    userRepository.findByEmail.mockRejectedValue(
      new Error("Database connection failed")
    );

    await expect(
      userService.createUser({
        name: "Ali",
        email: "ali@example.com"
      })
    ).rejects.toThrow("Database connection failed");

    expect(userRepository.create).not.toHaveBeenCalled();
  });
});