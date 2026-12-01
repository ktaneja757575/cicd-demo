const assert = require("assert");
const { greet } = require("./lib");

assert.ok(greet("v1").startsWith("Hello from CI/CD demo"), "greeting changed");
console.log("all tests passed");
