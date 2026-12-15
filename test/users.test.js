const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../src/app");

test("GET /api/users/101 returns a user", async () => {
  const response = await request(app)
    .get("/api/users/101");

  assert.equal(response.status, 200);
  assert.equal(response.body.id, 101);
  assert.equal(response.body.fullName, "Pritesh");
});

