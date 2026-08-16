const { test, expect } = require("@playwright/test");

const { ApiClient } = require("../api/apiClient");
const { SideDrawer } = require("../pages/SideDrawer");
const { ChatPage } = require("../pages/ChatPage");
const { testData } = require("../data/testData");
const { MessageApi } = require("../api/MessageApi");

test.describe("Message API", () => {
  test("@api @smoke Should login through API", async ({ request }) => {
    const api = new ApiClient(request);

    const user = await api.login();

    expect(user.token).toBeTruthy();

    expect(user.email).toBe(process.env.TEST_EMAIL);
  });

  test("@api @regression Invalid login should return 401", async ({ request }) => {
    const response = await request.post("/api/user/login", {
      data: {
        email: "wrong@example.com",
        password: "WrongPassword123",
      },
    });

    expect(response.status()).toBe(401);
  });

  test("@api @regression Invalid login should return correct error", async ({ request }) => {
    const response = await request.post("/api/user/login", {
      data: {
        email: "wrong@example.com",
        password: "WrongPassword123",
      },
    });

    expect(response.status()).toBe(401);

    const body = await response.json();

    expect(body.message).toBe("Invalid Email or Password");
  });

  test("Login should reject empty credentials", async ({ request }) => {
    const response = await request.post("/api/user/login", {
      data: {
        email: "",
        password: "",
      },
    });

    expect(response.status()).toBe(401);
  });

  test("@smoke Frontend should send correct chatId when sending message", async ({
    page,
  }) => {
    const sideDrawer = new SideDrawer(page);
    const chatPage = new ChatPage(page);

    await chatPage.goto();

    await sideDrawer.openSearch();
    const testUser = testData.users.receiver.name;

    await sideDrawer.searchUser(testUser);

    await sideDrawer.selectUser(testUser);

    const message = `Playwright test ${Date.now()}`;

    const messageRequestPromise = page.waitForRequest(
      (request) =>
        request.url().includes("/api/message") && request.method() === "POST",
    );

    await chatPage.sendMessage(message);

    const request = await messageRequestPromise;

    const body = request.postDataJSON();

    expect(body.content).toBe(message);

    expect(body.chatId).toBeTruthy();
  });

  test("@api @regression Should reject message without content", async ({ request }) => {
    const api = new ApiClient(request);

    await api.login();

    const response = await request.post("/api/message", {
      headers: api.getHeaders(),

      data: {
        chatId: "some-chat-id",
      },
    });

    expect(response.status()).toBe(400);
  });

  test("Sent message should persist in backend", async ({ page, request }) => {
    const sideDrawer = new SideDrawer(page);
    const chatPage = new ChatPage(page);

    const api = new ApiClient(request);

    const user = await api.login();

    const messageApi = new MessageApi(request, user.token);

    const testUser = testData.users.receiver.name;

    await chatPage.goto();

    await sideDrawer.openSearch();

    await sideDrawer.searchUser(testUser);

    await sideDrawer.selectUser(testUser);

    await expect(chatPage.messageInput).toBeVisible();

    const message = `Playwright persistence test ${Date.now()}`;

    const messageRequestPromise = page.waitForRequest(
      (request) =>
        request.url().includes("/api/message") && request.method() === "POST",
    );

    await chatPage.sendMessage(message);

    const messageRequest = await messageRequestPromise;

    const requestBody = messageRequest.postDataJSON();

    expect(requestBody.content).toBe(message);

    expect(requestBody.chatId).toBeTruthy();

    const response = await messageApi.getMessages(requestBody.chatId);

    expect(response.status()).toBe(200);
  });
});
