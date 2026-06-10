import express from "express";
import cors from "cors";

export function createApp(db) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.post("/api/log", (req, res) => {
    const { date, sector, sales, customers } = req.body;

    if (!date || !sector || sales == null || customers == null) {
      return res.status(400).json({ error: "date, sector, sales and customers are required" });
    }

    db.prepare(`
      INSERT INTO daily_log (date, sector, sales, customers)
      VALUES (@date, @sector, @sales, @customers)
      ON CONFLICT(date) DO UPDATE SET
        sector = excluded.sector,
        sales = excluded.sales,
        customers = excluded.customers
    `).run({ date, sector, sales, customers });

    const entry = db.prepare("SELECT * FROM daily_log WHERE date = ?").get(date);
    res.status(201).json(entry);
  });

  app.get("/api/summary", (req, res) => {
    const records = db.prepare("SELECT * FROM daily_log ORDER BY date ASC").all();

    const totals = records.reduce(
      (acc, row) => {
        acc.totalSales += row.sales;
        acc.totalCustomers += row.customers;
        return acc;
      },
      { totalSales: 0, totalCustomers: 0 }
    );

    res.json({
      totalSales: totals.totalSales,
      totalCustomers: totals.totalCustomers,
      totalEntries: records.length,
      records,
    });
  });

  return app;
}
