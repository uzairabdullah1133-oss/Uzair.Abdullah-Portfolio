const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function listModels() {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const models = await genAI.getGenerativeModel({ model: "gemini-pro" }); // Dummy to get the list

        // This is the actual way to list models in the newer SDK
        const result = await genAI.listModels();
        console.log("Available Models:");
        result.models.forEach(m => {
            console.log(`- ${m.name} (Methods: ${m.supportedGenerationMethods})`);
        });
    } catch (error) {
        console.error("Error listing models:", error.message);
    }
}

listModels();
