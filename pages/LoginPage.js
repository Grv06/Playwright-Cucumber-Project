class LoginPage {
  constructor(page) {
    this.page = page;

    this.username = '#user-name';
    this.password = '#password';
    this.loginBtn = '#login-button';
    this.dashboard = '.inventory_list';
  }

  async navigate(url) {
    await this.page.goto(url);
  }

  async login(username, password) {
    await this.page.fill(this.username, username);
    await this.page.fill(this.password, password);
    await this.page.click(this.loginBtn);
  }
}

module.exports = LoginPage;