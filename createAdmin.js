// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";
// import Admin from "./model/Admin.js";
// import dotenv from "dotenv";

// dotenv.config();

// // Connect to MongoDB
// mongoose.connect("mongodb://localhost:27017/portfolio").then(async () => {
//     console.log("Connected to MongoDB");

//     // Admin credentials - CHANGE THESE!
//     const username = "Mohamed0311";
//     const password = "25310900MMM";

//     try {
//         // Check if admin already exists
//         const existingAdmin = await Admin.findOne({ username });
//         if (existingAdmin) {
//             console.log("Admin user already exists!");
//             process.exit(0);
//         }

//         // Hash the password
//         const passwordHash = await bcrypt.hash(password, 10);

//         // Create admin user
//         const admin = new Admin({
//             username,
//             passwordHash
//         });

//         await admin.save();
//         console.log("Admin user created successfully!");
//         console.log(`Username: ${username}`);
//         console.log(`Password: ${password}`);
        
//     } catch (err) {
//         console.error("Error creating admin:", err);
//     } finally {
//         mongoose.connection.close();
//     }
// }).catch((err) => {
//     console.error("Error connecting to MongoDB", err);
// });
