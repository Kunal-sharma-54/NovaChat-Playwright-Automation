const { test, expect } = require("@playwright/test");

const { SideDrawer } = require("../pages/SideDrawer");

test.describe("NovaChat User Search", () => {
  test("User should be able to open Search User", async ({ page }) => {
    const sideDrawer = new SideDrawer(page);

    await page.goto("/chats");

    await sideDrawer.openSearch();

    await expect(sideDrawer.searchInput).toBeVisible();

    await expect(sideDrawer.searchButton).toBeVisible();
  });
});

test("@search @regression User should be able to search an existing user", async ({ page }) => {
  const sideDrawer = new SideDrawer(page);

  await page.goto("/chats");

  await sideDrawer.openSearch();

  await sideDrawer.searchUser("kunal sharma");

  await expect(page.getByText("kunal sharma")).toBeVisible();
});

test("Search should return no result for unknown user", async ({ page }) => {
  const sideDrawer = new SideDrawer(page);

  await page.goto("/chats");

  await sideDrawer.openSearch();

  await sideDrawer.searchUser("UserThatDefinitelyDoesNotExist999");

  await expect(
    page.getByText("UserThatDefinitelyDoesNotExist999"),
  ).not.toBeVisible();
});

test("Search should validate empty input", async ({ page }) => {
  const sideDrawer = new SideDrawer(page);

  await page.goto("/chats");

  await sideDrawer.openSearch();

  await sideDrawer.searchButton.click();

  await expect(page.getByText("Please enter something to search")).toBeVisible();
});
