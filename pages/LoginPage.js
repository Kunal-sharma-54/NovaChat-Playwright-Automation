class LoginPage {
  constructor(page) {
    this.page = page;

    this.LoginPanel = page.getByRole("tabpanel", { name: "Login" });

    this.emailInput = this.LoginPanel.getByPlaceholder("me@example.com");

    this.passwordInput = this.LoginPanel.getByPlaceholder("Enter Password");

    this.loginButton = this.LoginPanel.getByRole("button", {
      name: "Login",
    });

    this.showPasswordButton = this.LoginPanel.getByRole("button", {
      name: "Show",
    });

    this.signupTab = page.getByRole("tab", {
      name: "Sign up",
    });
  }

  async goto() {
    await this.page.goto("/");
  }

  async enterEmail(email) {
    await this.emailInput.fill(email);
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(email, password) {
    await this.enterEmail(email);

    await this.enterPassword(password);

    await this.clickLogin();
  }
  async showPassword() {
    await this.showPasswordButton.click();
  }

  async openSignup() {
    await this.signupTab.click();
  }
}

module.exports = { LoginPage };
