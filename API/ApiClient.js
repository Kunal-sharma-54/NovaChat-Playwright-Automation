const { expect } = require("@playwright/test");

class ApiClient {
  constructor(request) {
    this.request = request;
    this.token = null;
  }

  async login() {
    const response = await this.request.post("/api/user/login", {
      data: {
        email: process.env.TEST_EMAIL,
        password: process.env.TEST_PASSWORD,
      },
    });

    expect(response.status()).toBe(201);

    const body = await response.json();

    this.token = body.token;

    return body;
  }

  getHeaders() {
    return {
      Authorization: `Bearer ${this.token}`,
    };
  }
}

module.exports = { ApiClient };
