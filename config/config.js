require('dotenv').config();

module.exports = {
  baseURL: process.env.BASE_URL || "https://www.saucedemo.com",
  apiBaseURL: process.env.API_BASE_URL || "https://jsonplaceholder.typicode.com",

  testData: {
    username: "standard_user",
    password: "secret_sauce"
  }
};