const { test, expect } = require("@playwright/test");

test("SignUp test", async ({ page }) => {
  await page.goto("http://localhost:5173/");
  await page.getByRole("tab", { name: "Sign up" }).click();
  const signUpPannel = await page.getByRole('tabpanel',{name:'sign up'});

  await signUpPannel.getByPlaceholder("Enter Name").fill("demo_11");
  await signUpPannel.getByRole("textbox", { name: "Email" }).fill("demo1111@gmail.com");
  await signUpPannel
    .getByRole("textbox", { name: "Password",exact:'true' })
    .fill("demo1212");
  await signUpPannel
    .getByRole("textbox", { name: "Confirm Password" })
    .fill("demo1212");

    //profile png
    await signUpPannel.locator('input[type="file"]').setInputFiles('tests/test-data/profile.png');
  await signUpPannel.getByRole("button", { name: "Sign up" }).click();

  //check if the user perfectly enter in the chat section

  await expect(page.getByRole('button',{name:"search User"})).toBeVisible();
});
