const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const Signup = require("./signupModel");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/studentDB")
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("MongoDB Connection Error:", err);
});

// Home Route
app.get("/", (req, res) => {
    res.send("Signup Backend is Running");
});

// Signup Route
app.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check existing email
        const existingUser = await Signup.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = new Signup({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "Account created successfully!"
        });

    } catch (err) {
        console.log("Signup Error:", err);

        res.status(500).json({
            message: "Signup failed"
        });
    }
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});