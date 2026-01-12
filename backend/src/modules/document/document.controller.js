const fs = require("fs");
const OpenAI = require("openai");
const dotenv = require("dotenv");
const mammoth = require("mammoth");
const { generateFromTemplate } = require("./document.service.js");
const pdfParse = require("pdf-parse"); 
const { findPrompt } = require("../admin/admin.db.js")

dotenv.config();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function generateDocument(req, res, next) {
  try {
    const data = req.body || {}
    const files = req.files || {}
    
    console.log("Input Data:", data)

    let resumeText = ""
    let fileExt = "";
    if (files.attachments && files.attachments[0]) {
      const file = files.attachments[0]
      fileExt = file.originalname.split(".").pop().toLowerCase();
      
      try {
        if (fileExt === "pdf") {
          const file = req.files.attachments[0];
          const data = await pdfParse(file.buffer);
          resumeText = data.text;
        } else if (fileExt === "docx") {
          const { value } = await mammoth.extractRawText({ buffer: file.buffer });
          resumeText = value
        } else {
          throw new Error("Unsupported file type. Please upload .pdf or .docx")
        }
      } catch (error) {
        console.error("Error extracting text:", error)
        throw new Error("Failed to extract text from resume.")
      }
    }

    console.log("Extracted Resume Text:", resumeText.slice(0, 500));

    const combinedInput = 
    `
      ${JSON.stringify(data, null, 2)}

      -----
      Resume Content:
      ${resumeText}
    `
    const promptFromDB = await findPrompt();
    const finalPrompt = promptFromDB.content.replace("${combinedInput}", combinedInput)

    const completion = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [{ role: "user", content: finalPrompt }],
      response_format: { type: "json_object" }, 
    })

    const aiGenerated = JSON.parse(completion.choices[0].message.content)

    console.log("AI Output:", aiGenerated)


    const generatedPath = await generateFromTemplate({
      data: aiGenerated,
      files,
      templateId: data.templateId
    })

    console.log("Generated file:", generatedPath)

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );

    res.setHeader(
      "Content-Disposition",
      'attachment; filename="Generated_Resume.docx"'
    );

    res.download(generatedPath, (err) => {
      if (err) {
        console.error("Download err:", err);
        return next(err);
      }

      // Cleanup generated file
      setTimeout(() => {
        try {
          fs.unlinkSync(generatedPath);
          console.log("Temp file deleted:", generatedPath);
        } catch (err) {
          console.warn("Failed to delete temp file:", err);
        }
      }, 500);

      // Cleanup uploaded files
      try {
        Object.values(files)
          .flat()
          .forEach((f) => {
            if (f && f.path) fs.unlinkSync(f.path);
          });
      } catch (_) {
        console.warn("Failed to delete uploaded files");
      }

      if (err) {
        // Forward any error to Express error handler
        return next(err);
      }
    });

  } catch (err) {
    console.error("Error generating document:", err)
    next(err)
  }
}

module.exports = { generateDocument };