const {test,expect} = require('@playwright/test');

test('Login test',async({page})=>{
    await page.goto("http://localhost:5173");
    
    await page.getByRole('tab',{name:'Login'}).click();

    const login = await page.getByRole('tabpanel',{name:'Login'})

    await login.getByRole("textbox", { name: "Email" }).fill("demo1111@gmail.com");
    await login
      .getByRole("textbox", { name: "Password", exact: true })
      .fill("demo1212");
    await login.getByRole('button',{name:'Login'}).click();

    await expect(page.getByRole('button',{name:'Search User'})).toBeVisible();
});

test("Wrong password",async({page})=>{
  await page.goto("http://localhost:5173/");
  await page.getByRole('tab',{name:"Login"});

  const Login = await page.getByRole('tabpanel',{name:'Login'});

  await Login.getByRole('textbox',{name:"Email"}).fill('demo@gmail.com');
  await Login.getByRole('textbox',{name:'Password'}).fill("Wrong_Password");
  await Login.getByRole('button',{name:"Login"}).click();
  await expect(page.getByText("Invalid Email or Password")).toBeVisible();
});

test("Wrong Email", async ({ page }) => {
  await page.goto("http://localhost:5173/");
  await page.getByRole("tab", { name: "Login" });

  const Login = await page.getByRole("tabpanel", { name: "Login" });

  await Login.getByRole("textbox", { name: "Email" }).fill("Wrong Email");
  await Login.getByRole("textbox", { name: "Password" }).fill("demo1212");
  await Login.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText("Invalid Email or Password")).toBeVisible();
});

test("Empty fields", async ({ page }) => {
  await page.goto("http://localhost:5173/");
  await page.getByRole("tab", { name: "Login" });

  const Login = await page.getByRole("tabpanel", { name: "Login" });

  await Login.getByRole("textbox", { name: "Email" }).fill("");
  await Login.getByRole("textbox", { name: "Password" }).fill("");
  await Login.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText("Please Fill all the details")).toBeVisible();
});

