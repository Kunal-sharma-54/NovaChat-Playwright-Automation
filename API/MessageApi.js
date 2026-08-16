class MessageApi {
  constructor(request, token) {
    this.request = request;
    this.token = token;
  }

  async getMessages(chatId) {
    return await this.request.get(`/api/message/${chatId}`, {
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
    });
  }
}

module.exports = { MessageApi };
