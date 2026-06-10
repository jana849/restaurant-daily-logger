import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../src/app.js";
import { createDb } from "../src/db.js";

describe("API", () => {
  let app;

  beforeEach(() => {
    const db = createDb(":memory:");
    app = createApp(db);
  });

  it("POST /api/log creates a daily log entry", async () => {
    const res = await request(app).post("/api/log").send({
      date: "2026-06-01",
      sector: "Dine-in",
      sales: 1200.5,
      customers: 45,
    });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      date: "2026-06-01",
      sector: "Dine-in",
      sales: 1200.5,
      customers: 45,
    });
  });

  it("POST /api/log rejects missing fields", async () => {
    const res = await request(app).post("/api/log").send({ date: "2026-06-01" });
    expect(res.status).toBe(400);
  });

  it("GET /api/summary returns totals and records", async () => {
    await request(app).post("/api/log").send({
      date: "2026-06-01",
      sector: "Dine-in",
      sales: 1000,
      customers: 30,
    });
    await request(app).post("/api/log").send({
      date: "2026-06-02",
      sector: "Takeout",
      sales: 500,
      customers: 20,
    });

    const res = await request(app).get("/api/summary");

    expect(res.status).toBe(200);
    expect(res.body.totalSales).toBe(1500);
    expect(res.body.totalCustomers).toBe(50);
    expect(res.body.totalEntries).toBe(2);
    expect(res.body.records).toHaveLength(2);
  });
});
