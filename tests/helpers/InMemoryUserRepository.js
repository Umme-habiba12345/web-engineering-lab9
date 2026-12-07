class InMemoryUserRepository {
  constructor() {
    this.users = [];
    this.nextId = 1;
  }

  async findAll() {
    return this.users;
  }

  async findByEmail(email) {
    return this.users.find((user) => user.email === email) || null;
  }

  async create(userData) {
    const newUser = {
      id: this.nextId++,
      ...userData
    };
    this.users.push(newUser);
    return newUser;
  }
}

module.exports = InMemoryUserRepository;