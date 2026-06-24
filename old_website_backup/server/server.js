const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to Database
const connectDB = async () => {
    try {
        const conn = await require('mongoose').connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.log(`Error: ${error.message}`);
        process.exit(1);
    }
};
connectDB();

// Basic Route for Connectivity Test
app.get('/', (req, res) => {
    res.json({ message: 'TechbyHIT Server is running...' });
});

// Routes
app.use('/api/auth', require('./routes/auth.routes'));


// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
