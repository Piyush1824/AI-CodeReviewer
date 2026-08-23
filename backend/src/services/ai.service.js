const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function generateContent(code) {
    const result = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: `You are a senior software engineer reviewing JavaScript code. Give a concise, practical code review in GitHub-flavored Markdown. Use headings for Summary, Findings, and Suggested improvement. Prioritize correctness, security, readability, and maintainability. If the code is sound, say so plainly. Do not invent issues.\n\nCode to review:\n\n\`\`\`javascript\n${code}\n\`\`\``,
    });

    return result.text;
}

module.exports = generateContent;
