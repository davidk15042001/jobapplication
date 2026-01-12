function addSectionMarkers(text) {
  if (!text) return "";
  let markedText = text;
  markedText = markedText.replace(/\r\n/g, "\n").replace(/\n{2,}/g, "\n");
  const sectionMap = {
    "cover letter": "### COVER_LETTER ###",
    "motivation letter": "### COVER_LETTER ###",
    "about me": "### ABOUT_ME ###",
    "profile": "### ABOUT_ME ###",
    "summary": "### ABOUT_ME ###",
    "objective": "### ABOUT_ME ###",
    "work experience": "### WORK_EXPERIENCE ###",
    "professional experience": "### WORK_EXPERIENCE ###",
    "experience": "### WORK_EXPERIENCE ###",
    "education": "### EDUCATION ###",
    "academic background": "### EDUCATION ###",
    "skills": "### SKILLS ###",
    "technical skills": "### SKILLS ###",
    "competencies": "### SKILLS ###",
    "certifications": "### CERTIFICATES ###",
    "certificates": "### CERTIFICATES ###",
    "languages": "### LANGUAGES ###",
    "interests": "### INTERESTS ###",
    "hobbies": "### INTERESTS ###",
    "contact": "### CONTACT ###",
    "personal details": "### CONTACT ###",
  };
  for (const [key, marker] of Object.entries(sectionMap)) {
    const regex = new RegExp(`\\b${key}\\b`, "gi");
    markedText = markedText.replace(regex, marker);
  }
  const lines = markedText.split("\n");
  if (lines[0] && lines[0].trim().length > 0) {
    lines[0] = "### NAME_POSSIBLE ### " + lines[0].trim();
  }
  markedText = lines.join("\n");
  return markedText;
}

module.exports = { addSectionMarkers };
