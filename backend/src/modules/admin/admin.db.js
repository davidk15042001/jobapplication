const prisma = require("../../prisma/client.js");

const findPrompt = async () => {
    try {
        const prompt = await prisma.prompt.findUnique({
            where: { id: 1 },
        });
        return prompt;
    } catch (error) {
        console.error("Prisma error:", error);
        throw new Error("Failed to find prompt");
    }
}

const updateContent = async (newPrompt) => {
    try {
        const updatedPrompt = await prisma.prompt.upsert({
            where: { id: 1 },
            update: {
                content: newPrompt,
            },
            create: {
                content: newPrompt,
            },
        });
        return updatedPrompt;
    } catch (error) {
        console.error("Prisma error:", error);
        throw new Error("Failed to update content");
    }
}

module.exports = {
    findPrompt,
    updateContent
};