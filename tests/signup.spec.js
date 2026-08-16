const { test, expect } = require("@playwright/test");

const { SignupPage } = require("../pages/SignupPage");

test("@auth @smoke User should be able to signup", async ({ page }) => {
  const signupPage = new SignupPage(page);

  await page.goto("/");

  await signupPage.open();

  const name = `demo_${Date.now()}`;

  const email = `demo_${Date.now()}@gmail.com`;

  await signupPage.fillSignupForm({
    name,
    email,
    password: process.env.TEST_PASSWORD,
    profileImage: "tests/test-data/profile.png",
  });

  await expect(signupPage.signupButton).toBeEnabled();

  await signupPage.submit();

  await expect(
    page.getByRole("button", {
      name: "search User",
    }),
  ).toBeVisible();
});
