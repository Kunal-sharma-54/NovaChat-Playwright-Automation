const { test, expect } = require("@playwright/test");

test("Authenticated user should access chats", async ({ page }) => {
  await page.goto("/chats");

  await expect(page.getByText("My Chats")).toBeVisible();
});
