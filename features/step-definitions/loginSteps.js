const { Given, When, Then } = require('@cucumber/cucumber');
const LoginPage = require('../../pages/LoginPage');
const config = require('../../config/config');
const { expect } = require('chai');

let loginPage;

Given('user is on login page', async function () {
  loginPage = new LoginPage(this.page);
  await loginPage.navigate(config.baseURL);
});

When('user logs in', async function () {
  await loginPage.login(
    config.testData.username,
    config.testData.password
  );
});

Then('user should see dashboard', async function () {
  const visible = await this.page.isVisible(loginPage.dashboard);
  expect(visible).to.be.true;
});

console.log("PAGE:", this.page);