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
})