const { findPrompt, updateContent } = require("./admin.db.js");

const getPrompt = async (req, res) => {
    try {
        const prompt = await findPrompt();

        if (!prompt) {
            return res.status(409).json({
                success: false,
                message: "Prompt not found",
            });
        }

        return res
        .status(200)
        .json({
            success: true,
            prompt,
            message: "Prompt fetched successfully"
        });
    } catch (error) {
        console.error("Error while fetching prompt:", error);
        return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        });
    }
}

const updatePrompt = async (req, res) => {
    try {
        const { content } = req.body;
        const updatedPrompt = await updateContent(content);

        console.log("Prompt updated successfully");

        return res
        .status(200)
        .json({
            success: true,
            updatedPrompt,
            message: "Prompt updated successfully"
        });
    } catch (error) {
        console.error("Error while updating prompt:", error);
        return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        });
    }
}

module.exports = {
    getPrompt,
    updatePrompt
};