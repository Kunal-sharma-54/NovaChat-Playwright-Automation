class SideDrawer {
  constructor(page) {
    this.page = page;

    this.searchUserButton = page.getByRole("button", {
      name: /Search User/,
    });

    this.searchInput = page.getByPlaceholder("Search by name or email");

    this.searchButton = page.getByRole("button", {
      name: "Search",
      exact: true,
    });

    
  }

  async openSearch() {
    await this.searchUserButton.click();
  }
  async selectUser(userName) {
    await this.page.getByLabel('Search Users').getByText(userName).click();
}

  async searchUser(searchText) {
    await this.searchInput.fill(searchText);
    await this.searchButton.click();
  }
}

module.exports = { SideDrawer };
