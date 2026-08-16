class ChatPage {
  constructor(page) {
    this.page = page;

    this.messageInput = page.getByPlaceholder("Enter a message...");

    this.sendButton = page.getByRole("button", {
      name: "Send",
    });

    this.selectChatMessage = page.getByText("Select a Chat");
  }

  async goto() {
    await this.page.goto("/chats");
  }

  async enterMessage(message) {
    await this.messageInput.fill(message);
  }

  async sendMessage(message) {
    await this.enterMessage(message);

    await this.messageInput.press("Enter");
  }

  async clickSend() {
    await this.sendButton.click();
  }
}

module.exports = { ChatPage };
