const { Before, After, setWorldConstructor } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

class CustomWorld {
  constructor() {
    this.browser = null;
    this.context = null;
    this.page = null;
  }
}

setWorldConstructor(CustomWorld);

Before(async function () {
    console.log("🔥 BEFORE HOOK EXECUTING");
  this.browser = await chromium.launch({ headless: false });

  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  console.log("PAGE CREATED:", !!this.page);
});

After(async function () {
  if (this.page) await this.page.close();
  if (this.context) await this.context.close();
  if (this.browser) await this.browser.close();
});