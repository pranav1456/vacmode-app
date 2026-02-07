const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());
app.use(cors()); // This prevents the "CORS error"

// 1. Connect to MongoDB (Local or Atlas)
mongoose.connect('mongodb://localhost:27000/vacmode_db');

// 2. Define how a User looks (Schema)
const userSchema = new mongoose.Schema({
    username: String,
    email: { type: String, unique: true },
    password: { type: String, required: true }
});
const User = mongoose.model('User', userSchema);

// 3. The Registration Route (for create.html)
app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        // Secure the password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = new User({ username, email, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: "User saved to MongoDB!" });
    } catch (err) {
        res.status(400).json({ error: "Email already exists!" });
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));