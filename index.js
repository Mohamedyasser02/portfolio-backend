import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


mongoose.connect("mongodb://localhost:27017/portfolio").then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>{
    console.error("Error connecting to MongoDB", err);
});

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

import projectRoutes from "./controller/projectController.js";
import adminRoutes from "./controller/adminController.js";
import skillsRoutes from "./controller/skillsController.js";
import authRoutes from "./controller/authController.js";
import aboutRoutes from "./controller/aboutController.js";
import jobRoutes from "./controller/jobsController.js";
import contactRoutes from "./controller/contactController.js";
app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/projects", projectRoutes);
app.use("/skills", skillsRoutes);
app.use("/about", aboutRoutes);
app.use("/jobs", jobRoutes);
app.use("/contact", contactRoutes);









app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})