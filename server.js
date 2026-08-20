const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allow frontend to call backend
app.use(express.json()); // Parse JSON bodies
app.use(express.static(__dirname)); // Serve your portfolio files (index.html, etc.)

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
    console.error('\x1b[31m%s\x1b[0m', 'CRITICAL ERROR: GEMINI_API_KEY is not set or is still the placeholder.');
    console.error('\x1b[33m%s\x1b[0m', 'Please update your .env file with a real key from https://aistudio.google.com/app/apikey');
}

const genAI = new GoogleGenerativeAI(apiKey);

// Chat Endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        // Using gemini-3.6-flash for latest features and maximum stability
        const model = genAI.getGenerativeModel({ model: "gemini-3.6-flash" });

        // System prompt providing rich context about Uzair Abdullah
        const systemPrompt = `You are the friendly, professional AI Assistant for Uzair Abdullah's portfolio website.
Uzair Abdullah is a Web & Software Developer based in Multan, Pakistan.
- Education: Bachelors of Software Engineering at Emerson University Multan (2024-Present).
- Technical Skills: HTML5, CSS3, JavaScript (ES6+), React, Python, Java, Databases (MySQL), Git & Version Control.
- Experience: Web Developer Intern at Apexiums Technologies and Developers Hub Technologies (MERN Stack); Machine Learning Intern at AREC Technologies; AI Workshop at Digitech Offerings.
- Featured Projects: Marhaba Atta Chakki (E-commerce Web App), School Management System, Teacher-Student-Admin Portal.
- Contact Details: Email (uzair.abdullah1133@gmail.com), WhatsApp (+92 314 0408651), LinkedIn (abdullah-malik-61b063353), GitHub (uzairabdullah1133-oss).

Be helpful, polite, concise, and answer questions accurately about Uzair and his work.
User question: ${message}`;

        // Generate response
        const result = await model.generateContent(systemPrompt);
        const response = await result.response;
        const text = response.text();

        res.json({ reply: text });

    } catch (error) {
        console.error('--- Gemini API Error Details ---');
        console.error('Message:', error.message);
        console.error('Stack:', error.stack);
        if (error.response) {
            console.error('API Response Error:', error.response.text());
        }
        res.status(500).json({
            error: 'Failed to get response from AI',
            details: error.message
        });
    }
});

// Start Server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log('Ensure you have GEMINI_API_KEY set in your .env file');
});
