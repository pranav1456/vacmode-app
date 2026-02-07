// The Login Route (for 2nd.html)
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: "User not found!" });
        }

        // 2. Check if password matches
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: "Invalid credentials!" });
        }

        // 3. Success!
        res.status(200).json({ message: "Login successful!", username: user.username });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});