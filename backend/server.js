import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import pengajuanRoutes from "./routes/pengajuanRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://admin_siperajaka:Siperajaka2025!@siperjaka.bwtwo7k.mongodb.net/siperjaka?retryWrites=true&w=majority&appName=SIPERJAKA"
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err));

app.use("/api/pengajuans", pengajuanRoutes);

app.listen(5001, () =>
  console.log("Server berjalan di http://localhost:5001")
);
