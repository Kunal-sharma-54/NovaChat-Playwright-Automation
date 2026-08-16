const { test: setup, expect } = require("@playwright/test");
require("dotenv").config();

const authFile = "playwright/.auth/user.json";

setup("authenticate", async ({ page }) => {
  await page.goto("/");
  const Logintab = page.getByRole('tabpanel',{name:'Login'});
  await Logintab.getByRole('textbox',{name:"Email"}).fill(process.env.TEST_EMAIL);
  await Logintab.getByRole('textbox',{name:'Password'}).fill(process.env.TEST_PASSWORD)

  await Logintab
    .getByRole("button", {
      name: "Login",
    })
    .click();

  await expect(page).toHaveURL(/chats/);

  await page.context().storageState({
    path: authFile,
  });
});
