const { test, expect } = require("@playwright/test");

const { LoginPage } = require("../pages/LoginPage");

test.describe("NovaChat Login", () => {
  test("@smoke Login page should be displayed", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await expect(loginPage.emailInput).toBeVisible();

    await expect(loginPage.passwordInput).toBeVisible();

    await expect(loginPage.loginButton).toBeVisible();
  });

  test("@regression Should show validation when fields are empty", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.clickLogin();

    await expect(page.getByText("Please Fill all the details")).toBeVisible();
  });

  test("@smoke User should login with valid credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);

    await expect(page).toHaveURL(/chats/);
  });

  test("Password should be hidden by default", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await expect(loginPage.passwordInput).toHaveAttribute("type", "password");
  });

  test("@regression Password should become visible after clicking Show", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.enterPassword("TestPassword123");

    await loginPage.showPassword();

    await expect(loginPage.passwordInput).toHaveAttribute("type", "text");
  });

  test("User should not login with invalid credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login("wrong@example.com", "WrongPassword123");

    await expect(page.getByText("Invalid Email or Password")).toBeVisible();
  });

  test("User should navigate to signup page", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.openSignup();

    await expect(page.getByPlaceholder("Enter Name")).toBeVisible();
  });
});
