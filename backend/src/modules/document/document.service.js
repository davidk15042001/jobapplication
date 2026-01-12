const fs = require("fs");
const path = require("path");
const PizZip = require("pizzip");
const Docxtemplater = require("docxtemplater");
const ImageModule = require("docxtemplater-image-module-free");

const TEMPLATE_MAP = {
  "1": "job_template1.docx",
  "2": "job_template2.docx",
  "3": "job_template3.docx",
  "4": "job_template4.docx",
  "5": "job_template5.docx",
  "6": "job_template6.docx",
};

const GENERATED_DIR =
  process.env.GENERATED_DIR ||
  path.join(__dirname, "..", "..", "..", "generated");

if (!fs.existsSync(GENERATED_DIR)) fs.mkdirSync(GENERATED_DIR, { recursive: true });

function readFileSyncSafe(filePath) {
  return fs.readFileSync(filePath);
}

function getImageFromFileSync(imagePath) {
  return fs.readFileSync(imagePath);
}

// image module options
const imageModuleOptions = {
  centered: false,
  getImage: (tagValue) => {
    if (!tagValue) return null;
    try {
      return getImageFromFileSync(tagValue);
    } catch (e) {
      return null;
    }
  },
  getSize: () => [120, 120], // fixed size in pixels
};

async function generateFromTemplate({ data = {}, files = {}, templateId}) {

  console.log("templateId:", templateId);

  const TEMPLATE_PATH = path.join(
    __dirname, 
    "..", "..", "..", 
    "templates", 
  TEMPLATE_MAP[templateId]);

  console.log("Trying to read template from:", TEMPLATE_PATH);

  // 1) load template
  const content = readFileSyncSafe(TEMPLATE_PATH);
  const zip = new PizZip(content);

  // 2) create docxtemplater instance with image module & options
  const imageModule = new ImageModule(imageModuleOptions);
  const doc = new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true,
    nullGetter: () => "", // replace missing placeholders with empty string
    modules: [imageModule],
    delimiters: { start: '[[', end: ']]' } // <-- add this line
  });
  
  // 3) handle profile photo if uploaded
  if (files.photo && files.photo[0]) {
    data.profile_photo = files.photo[0].path;
  } else {
    data.profile_photo = null;
  }

  // 4) handle multi-line fields like responsibilities
  if (data.responsibilities) {
    data.responsibilities = data.responsibilities
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  // 5) render template with data
  try {
    doc.render(data);
  } catch (error) {
    console.error("Docxtemplater render error:", error);
    throw error;
  }

  // 6) generate buffer and save output file
  const buf = doc.getZip().generate({ type: "nodebuffer" });
  const fileName = `application-${Date.now()}.docx`;
  const outPath = path.join(GENERATED_DIR, fileName);
  fs.writeFileSync(outPath, buf);

  return outPath;
}

module.exports = { readFileSyncSafe, getImageFromFileSync, imageModuleOptions, generateFromTemplate };
