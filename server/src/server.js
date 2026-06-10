import { createApp } from "./app.js";
import { createDb } from "./db.js";

const db = createDb();
const app = createApp(db);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
