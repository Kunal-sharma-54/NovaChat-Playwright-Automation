const { test, expect } = require("@playwright/test");

const { ChatPage } = require("../pages/ChatPage");
const {SideDrawer} = require('../pages/SideDrawer');
const { testData } = require("../data/testData");

test.describe("NovaChat Chat", () => {
  test("@chat @smoke Chat page should open for authenticated user", async ({ page }) => {
    const chatPage = new ChatPage(page);

    await chatPage.goto();

    await expect(chatPage.selectChatMessage).toBeVisible();
  });
});

test("User should be able to search and open a chat", async ({ page }) => {
  const sideDrawer = new SideDrawer(page);
  const chatPage = new ChatPage(page);

  await chatPage.goto();

  await sideDrawer.openSearch();

  await sideDrawer.searchUser("kunal sharma");

  await sideDrawer.selectUser("kunal sharma");

  await expect(chatPage.messageInput).toBeVisible();
});

test("User should be able to send a message", async ({ page }) => {
  const sideDrawer = new SideDrawer(page);
  const chatPage = new ChatPage(page);

  await chatPage.goto();

  await sideDrawer.openSearch();

  const testUser = testData.users.receiver.name;

  await sideDrawer.searchUser(testUser);

  await sideDrawer.selectUser(testUser);

  const message = `Playwright test ${Date.now()}`;

  await chatPage.sendMessage(message);

  await expect(
    page.getByText(message, {
      exact: true,
    }),
  ).toBeVisible();
});