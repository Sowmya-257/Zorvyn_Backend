const express = require("express");
const app = express();

// middleware
app.use(express.json());


const userRoutes = require("./routes/userRoutes");
const { auth } = require("./middleware/authMiddleware");
const transactionRoutes = require("./routes/transactionRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");

// test route
app.get("/", (req, res) => {
  res.send("API is running ");
});

app.get("/protected", auth, (req, res) => {
  res.json({ msg: "Protected route accessed", user: req.user });
});

// routes
app.use("/api/users", userRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/dashboard", dashboardRoutes);

module.exports = app;