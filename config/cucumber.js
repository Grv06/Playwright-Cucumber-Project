module.exports = {
  default: {
    paths: ["features/**/*.feature"],
    require: [
      "tests/hooks.js",
      "features/step-definitions/**/*.js"
    ],
    format: ["progress"],
    publishQuiet: true
  }
};