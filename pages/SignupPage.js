class SignupPage {
  constructor(page) {
    this.page = page;

    this.signupTab = page.getByRole("tab", {
      name: "Sign up",
    });

    this.signupPanel = page.getByRole("tabpanel", {
      name: "sign up",
    });

    this.nameInput = this.signupPanel.getByPlaceholder("Enter Name");

    this.emailInput = this.signupPanel.getByRole("textbox", {
      name: "Email",
    });

    this.passwordInput = this.signupPanel.getByRole("textbox", {
      name: "Password",
      exact: true,
    });

    this.confirmPasswordInput = this.signupPanel.getByRole("textbox", {
      name: "Confirm Password",
    });

    this.profileImageInput = this.signupPanel.locator('input[type="file"]');

    this.signupButton = this.signupPanel.getByRole("button", {
      name: "Sign up",
    });
  }

  async open() {
    await this.signupTab.click();
  }

  async fillSignupForm({ name, email, password, profileImage }) {
    await this.nameInput.fill(name);

    await this.emailInput.fill(email);

    await this.passwordInput.fill(password);

    await this.confirmPasswordInput.fill(password);

    if (profileImage) {
      await this.profileImageInput.setInputFiles(profileImage);
    }
  }

  async submit() {
    await this.signupButton.click();
  }
}

module.exports = {
  SignupPage,
};
