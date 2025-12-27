const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const productsRoutes = require("./routes/products");
const transactionsRoutes = require("./routes/transactions");
const profileRoutes = require("./routes/profile");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/transactions", transactionsRoutes);
app.use("/api/profile", profileRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🌾 Farmer Backend running on http://localhost:${PORT}`);
});
