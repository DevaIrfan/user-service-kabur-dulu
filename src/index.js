import "dotenv/config";
import express from "express";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import bookingRoutes from "./routes/booking.routes.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => res.send("User Service Running"));

app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.use("/booking", bookingRoutes);

app.listen(process.env.PORT, () =>
  console.log(`User Service running at http://localhost:${process.env.PORT}`)
);
