// server.js
const express = require("express");
require("dotenv").config();
const cors = require("cors");

const authRoutes = require("./routes/auth.js");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => res.send("API is running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwiaWF0IjoxNzYyMjQ3NTYzLCJleHAiOjE3NjIyNTExNjN9._Q0jLEeVWXRFCsSY9hcRQPHan-ffrs8OQ801oAe5bMY
