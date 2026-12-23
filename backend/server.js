const dotenv = require("dotenv");
dotenv.config();


const express = require("express"); 
const cors = require("cors");
const passport = require("passport");
require("./config/passport");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const pdfRoutes = require("./routes/pdfRoutes");

const app = express();

connectDB();

const allowedOrigins = [
  "https://archivio.tech",
  "https://www.archivio.tech",
  ...(process.env.NODE_ENV === "production"
    ? []
    : [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
      ]),
  ...(process.env.CORS_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());
app.use(passport.initialize());
const path = require("path");


app.use("/uploads", express.static("uploads"));
app.use("/api/auth", authRoutes)
app.use("/api/pdf", pdfRoutes);


app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});                                                                               
