const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const argon2 = require("argon2");

async function main() {
  console.log("Seeding database...");
  const seedPrompt = false;
  if (seedPrompt) {
    const promptData = {
      content: `
          Your text is this \${combinedInput}
          Using this text returns a JSON object with the following keys,
          The values you can keep in german or empty strings:
          If you don't find a value for a key, leave it as an empty string. Do not add any extra keys. Do not change the keys. Do not include any explanations. Only the json
          {
              "NAME": "" -> the first name of the CV owner (if you dont have it, leave it empty),
              "SURNAME": "" -> the last name of the CV owner (if you dont have it, leave it empty),
              "EMAIL": "" -> the email of the CV owner (if you dont have it, leave it empty),
              "PHONENUMBER": "" -> the phone number of the CV owner (if you dont have anything about it, leave it empty, but if you have anything about it then include it, even one word counts),
              "ADDRESS": "" -> the address of the CV owner (if you dont have anything about it, leave it empty, but if you have anything about it then include it, even one word counts),
              "ZIPCODE": "" -> the zipcode of the CV owner (if you dont have it, leave it empty),
              "LOCATION": "" -> the location of the CV owner (if you dont have it, leave it empty),
              "BIRTHDATE": "" -> the birthdate of the CV owner (in format DD.MM.YYYY),
              "BIRTHPLACE": "" -> the birthplace of the CV owner (if you dont have it, leave it empty),
              "NATIONALITY": "" -> the nationality of the CV owner (if you dont have it, leave it empty),
              "MARITAL_STATUS": "" -> the marital status of the CV owner (if you dont have it, leave it empty),
              "POSITION": "" -> the position to which the applicant is applying for (if you dont have it, leave it empty),
              "SUBTITLE": "" -> Create me a sub-headline for the cover page of my CV. The Sub-headline should be 5 to 6 words long and eloquent.,
              "WEBSITE": "" -> the personal or professional website of the CV owner (if you don't have it, leave it empty),
  
              "EXPERTISE_ONE": "" -> the expertise text (or area) of the CV owner, max 90 characters including spaces (if you don’t have it, leave it empty),
              "EXPERTISE_TWO": "" -> the second expertise text (or area), max 90 characters including spaces (if you don’t have it, leave it empty),
              "EXPERTISE_THREE": "" -> the third expertise text (or area), max 90 characters including spaces (if you don’t have it, leave it empty),
              "EXPERTISE_FOUR": "" -> the fourth expertise text (or area), max 90 characters including spaces (if you don’t have it, leave it empty),
              "EXPERTISE_FIVE": "" -> the fifth expertise text (or area), max 90 characters including spaces (if you don’t have it, leave it empty),
              "EXPERTISE_SIX": "" -> the sixth expertise text (or area), max 90 characters including spaces (if you don’t have it, leave it empty),
              "EXPERTISE_SEVEN": "" -> the seventh expertise text (or area), max 90 characters including spaces (if you don’t have it, leave it empty),
              "EXPERTISE_EIGHT": "" -> the eighth expertise text (or area), max 90 characters including spaces (if you don’t have it, leave it empty),
              "EXPERTISE_NINE": "" -> the ninth expertise text (or area), max 90 characters including spaces (if you don’t have it, leave it empty),
              "EXPERTISE_TEN": "" -> the tenth expertise text (or area), max 90 characters including spaces (if you don’t have it, leave it empty),
              
              "1_SHORT_EXPERTISE": "" -> a concise, clear version of EXPERTISE_ONE; summarize the expertise in a single line; leave empty if unknown,
              "2_SHORT_EXPERTISE": "" -> a concise, clear version of EXPERTISE_TWO; summarize the expertise in a single line; leave empty if unknown,
              "3_SHORT_EXPERTISE": "" -> a concise, clear version of EXPERTISE_THREE; summarize the expertise in a single line; leave empty if unknown,
              "4_SHORT_EXPERTISE": "" -> a concise, clear version of EXPERTISE_FOUR; summarize the expertise in a single line; leave empty if unknown,
              "5_SHORT_EXPERTISE": "" -> a concise, clear version of EXPERTISE_FIVE; summarize the expertise in a single line; leave empty if unknown,
              "6_SHORT_EXPERTISE": "" -> a concise, clear version of EXPERTISE_SIX; summarize the expertise in a single line; leave empty if unknown,
              "7_SHORT_EXPERTISE": "" -> a concise, clear version of EXPERTISE_SEVEN; summarize the expertise in a single line; leave empty if unknown,
              "8_SHORT_EXPERTISE": "" -> a concise, clear version of EXPERTISE_EIGHT; summarize the expertise in a single line; leave empty if unknown,
              "9_SHORT_EXPERTISE": "" -> a concise, clear version of EXPERTISE_NINE; summarize the expertise in a single line; leave empty if unknown,
              "10_SHORT_EXPERTISE": "" -> a concise, clear version of EXPERTISE_TEN; summarize the expertise in a single line; leave empty if unknown,
              
              "1_SOFT_SKILL": "" -> generate a relevant soft skill (e.g., “Teamwork”, “Leadership”, “Adaptability”); never leave empty; must be professional,
              "2_SOFT_SKILL": "" -> generate a relevant soft skill; must be different from 1_SOFT_SKILL; never leave empty,
              "3_SOFT_SKILL": "" -> generate a relevant soft skill; must be different from above; never leave empty,
              "4_SOFT_SKILL": "" -> generate a relevant soft skill; must be different from above; never leave empty,
              "5_SOFT_SKILL": "" -> generate a relevant soft skill; must be different from above; never leave empty,
              "6_SOFT_SKILL": "" -> generate a relevant soft skill; must be different from above; never leave empty,
              "7_SOFT_SKILL": "" -> generate a relevant soft skill; must be different from above; never leave empty,
              "8_SOFT_SKILL": "" -> generate a relevant soft skill; must be different from above; never leave empty,
              "9_SOFT_SKILL": "" -> generate a relevant soft skill; must be different from above; never leave empty,
              "10_SOFT_SKILL": "" -> generate a relevant soft skill; must be different from above; never leave empty,
  
              "RECIPIENT_COMPANY_NAME": "" -> the company name of the recipient (if you dont have it, leave it empty),
              "RECIPIENT_CONTACT_NAME": "" -> the contact name of the recipient (if you dont have it, leave it empty),
              "RECIPIENT_STREET_ADDRESS": "" -> the street address of the recipient (if you dont have it, leave it empty),
              "RECIPIENT_POSTAL_CODE": "" -> the postal code of the recipient (if you dont have it, leave it empty),
              "RECIPIENT_CITY": "" -> the city of the recipient (if you dont have it, leave it empty),
          
              "1_START_DATE": "" -> start date of 1st job (leave empty if unknown),
              "1_END_DATE": "" -> end date of 1st job (leave empty if unknown),
              "1_POSITION": "" -> position/title of 1st job (leave empty if unknown),
              "1_LOCATION": "" -> location of 1st job (leave empty if unknown),
              "1_POINT_1": "" -> MUST generate if 1_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "1_POINT_2": "" -> MUST generate if 1_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "1_POINT_3": "" -> MUST generate if 1_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "1_POINT_4": "" -> MUST generate if 1_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "1_POINT_5": "" -> MUST generate if 1_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "1_POINT_6": "" -> MUST generate if 1_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "1_POINT_7": "" -> MUST generate if 1_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "1_POINT_8": "" -> MUST generate if 1_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "1_POINT_9": "" -> MUST generate if 1_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "1_POINT_10": "" -> MUST generate if 1_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
  
              "2_START_DATE": "" -> start date of 2nd job (leave empty if unknown),
              "2_END_DATE": "" -> end date of 2nd job (leave empty if unknown),
              "2_POSITION": "" -> position/title of 2nd job (leave empty if unknown),
              "2_LOCATION": "" -> location of 2nd job (leave empty if unknown),
              "2_POINT_1": "" -> MUST generate if 2_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "2_POINT_2": "" -> MUST generate if 2_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "2_POINT_3": "" -> MUST generate if 2_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "2_POINT_4": "" -> MUST generate if 2_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "2_POINT_5": "" -> MUST generate if 2_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "2_POINT_6": "" -> MUST generate if 2_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "2_POINT_7": "" -> MUST generate if 2_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "2_POINT_8": "" -> MUST generate if 2_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "2_POINT_9": "" -> MUST generate if 2_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "2_POINT_10": "" -> MUST generate if 2_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
  
              "3_START_DATE": "" -> start date of 3rd job (leave empty if unknown),
              "3_END_DATE": "" -> end date of 3rd job (leave empty if unknown),
              "3_POSITION": "" -> position/title of 3rd job (leave empty if unknown),
              "3_LOCATION": "" -> location of 3rd job (leave empty if unknown),
              "3_POINT_1": "" -> MUST generate if 3_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "3_POINT_2": "" -> MUST generate if 3_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "3_POINT_3": "" -> MUST generate if 3_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "3_POINT_4": "" -> MUST generate if 3_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "3_POINT_5": "" -> MUST generate if 3_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "3_POINT_6": "" -> MUST generate if 3_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "3_POINT_7": "" -> MUST generate if 3_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "3_POINT_8": "" -> MUST generate if 3_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "3_POINT_9": "" -> MUST generate if 3_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "3_POINT_10": "" -> MUST generate if 3_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
  
              "4_START_DATE": "" -> start date of 4th job (leave empty if unknown),
              "4_END_DATE": "" -> end date of 4th job (leave empty if unknown),
              "4_POSITION": "" -> position/title of 4th job (leave empty if unknown),
              "4_LOCATION": "" -> location of 4th job (leave empty if unknown),
              "4_POINT_1": "" -> MUST generate if 4_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "4_POINT_2": "" -> MUST generate if 4_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "4_POINT_3": "" -> MUST generate if 4_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "4_POINT_4": "" -> MUST generate if 4_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "4_POINT_5": "" -> MUST generate if 4_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "4_POINT_6": "" -> MUST generate if 4_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "4_POINT_7": "" -> MUST generate if 4_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "4_POINT_8": "" -> MUST generate if 4_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "4_POINT_9": "" -> MUST generate if 4_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "4_POINT_10": "" -> MUST generate if 4_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
  
              "5_START_DATE": "" -> start date of 5th job (leave empty if unknown),
              "5_END_DATE": "" -> end date of 5th job (leave empty if unknown),
              "5_POSITION": "" -> position/title of 5th job (leave empty if unknown),
              "5_LOCATION": "" -> location of 5th job (leave empty if unknown),
              "5_POINT_1": "" -> MUST generate if 5_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "5_POINT_2": "" -> MUST generate if 5_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "5_POINT_3": "" -> MUST generate if 5_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "5_POINT_4": "" -> MUST generate if 5_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "5_POINT_5": "" -> MUST generate if 5_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "5_POINT_6": "" -> MUST generate if 5_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "5_POINT_7": "" -> MUST generate if 5_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "5_POINT_8": "" -> MUST generate if 5_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "5_POINT_9": "" -> MUST generate if 5_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "5_POINT_10": "" -> MUST generate if 5_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
  
              "6_START_DATE": "" -> start date of 6th job (leave empty if unknown),
              "6_END_DATE": "" -> end date of 6th job (leave empty if unknown),
              "6_POSITION": "" -> position/title of 6th job (leave empty if unknown),
              "6_LOCATION": "" -> location of 6th job (leave empty if unknown),
              "6_POINT_1": "" -> MUST generate if 6_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "6_POINT_2": "" -> MUST generate if 6_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "6_POINT_3": "" -> MUST generate if 6_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "6_POINT_4": "" -> MUST generate if 6_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "6_POINT_5": "" -> MUST generate if 6_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "6_POINT_6": "" -> MUST generate if 6_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "6_POINT_7": "" -> MUST generate if 6_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "6_POINT_8": "" -> MUST generate if 6_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "6_POINT_9": "" -> MUST generate if 6_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "6_POINT_10": "" -> MUST generate if 6_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
  
              "7_START_DATE": "" -> start date of 7th job (leave empty if unknown),
              "7_END_DATE": "" -> end date of 7th job (leave empty if unknown),
              "7_POSITION": "" -> position/title of 7th job (leave empty if unknown),
              "7_LOCATION": "" -> location of 7th job (leave empty if unknown),
              "7_POINT_1": "" -> MUST generate if 7_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "7_POINT_2": "" -> MUST generate if 7_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "7_POINT_3": "" -> MUST generate if 7_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "7_POINT_4": "" -> MUST generate if 7_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "7_POINT_5": "" -> MUST generate if 7_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "7_POINT_6": "" -> MUST generate if 7_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "7_POINT_7": "" -> MUST generate if 7_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "7_POINT_8": "" -> MUST generate if 7_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "7_POINT_9": "" -> MUST generate if 7_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
              "7_POINT_10": "" -> MUST generate if 7_POSITION is present; do NOT skip; single-line; no line breaks; max 58 characters,
  
              "8_START_DATE": "" -> start date of the 8th job (leave empty if unknown),
              "8_END_DATE": "" -> end date of the 8th job (leave empty if unknown),
              "8_POSITION": "" -> position/title of the 8th job (leave empty if unknown),
              "8_LOCATION": "" -> location of the 8th job (leave empty if unknown),
              "8_POINT_1": "" -> MUST generate if 8_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "8_POINT_2": "" -> MUST generate if 8_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "8_POINT_3": "" -> MUST generate if 8_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "8_POINT_4": "" -> MUST generate if 8_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "8_POINT_5": "" -> MUST generate if 8_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "8_POINT_6": "" -> MUST generate if 8_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "8_POINT_7": "" -> MUST generate if 8_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "8_POINT_8": "" -> MUST generate if 8_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "8_POINT_9": "" -> MUST generate if 8_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "8_POINT_10": "" -> MUST generate if 8_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
  
              "9_START_DATE": "" -> start date of the 9th job (leave empty if unknown),
              "9_END_DATE": "" -> end date of the 9th job (leave empty if unknown),
              "9_POSITION": "" -> position/title of the 9th job (leave empty if unknown),
              "9_LOCATION": "" -> location of the 9th job (leave empty if unknown),
              "9_POINT_1": "" -> MUST generate if 9_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "9_POINT_2": "" -> MUST generate if 9_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "9_POINT_3": "" -> MUST generate if 9_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "9_POINT_4": "" -> MUST generate if 9_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "9_POINT_5": "" -> MUST generate if 9_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "9_POINT_6": "" -> MUST generate if 9_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "9_POINT_7": "" -> MUST generate if 9_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "9_POINT_8": "" -> MUST generate if 9_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "9_POINT_9": "" -> MUST generate if 9_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "9_POINT_10": "" -> MUST generate if 9_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
  
              "10_START_DATE": "" -> start date of the 10th job (leave empty if unknown),
              "10_END_DATE": "" -> end date of the 10th job (leave empty if unknown),
              "10_POSITION": "" -> position/title of the 10th job (leave empty if unknown),
              "10_LOCATION": "" -> location of the 10th job (leave empty if unknown),
              "10_POINT_1": "" -> MUST generate if 10_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "10_POINT_2": "" -> MUST generate if 10_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "10_POINT_3": "" -> MUST generate if 10_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "10_POINT_4": "" -> MUST generate if 10_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "10_POINT_5": "" -> MUST generate if 10_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "10_POINT_6": "" -> MUST generate if 10_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "10_POINT_7": "" -> MUST generate if 10_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "10_POINT_8": "" -> MUST generate if 10_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "10_POINT_9": "" -> MUST generate if 10_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
              "10_POINT_10": "" -> MUST generate if 10_POSITION is present; single-line; no line breaks; max 58 characters; must be relevant to the position,
  
              "COVER_LETTER": "" -> Write me a strong and eloquent cover letter with almost 2350 characters according to the 5-star method. Do not start with 'With great interest To,' and do NOT include any line breaks (\n or \n\n). Make it a single continuous paragraph.,
  
              "1_SKILL": "" -> generate a relevant professional or technical skill (e.g., “JavaScript”, “Project Management”, “Data Analysis”); never leave empty; must match the user’s likely domain or resume context,
              "2_SKILL": "" -> generate a relevant skill different from 1_SKILL; never leave empty,
              "3_SKILL": "" -> generate a relevant skill different from above; never leave empty,
              "4_SKILL": "" -> generate a relevant skill different from above; never leave empty,
              
              "1_EDUCATION_DATE": "" -> joining date of the first internship or training (extract from data; leave empty if not found),
              "1_EDUCATION": "" -> position or role at which the person joined in the first internship (extract only; do not generate; leave empty if not found),
              "1_EDUCATION_COMPANY": "" -> company or organization name where the first internship was done (extract only; leave empty if not found),
  
              "2_EDUCATION_DATE": "" -> joining date of the second internship or training (extract from data; leave empty if not found),
              "2_EDUCATION": "" -> position or role at which the person joined in the second internship (extract only; do not generate; leave empty if not found),
              "2_EDUCATION_COMPANY": "" -> company or organization name where the second internship was done (extract only; leave empty if not found),
              
              "1_EDUCATION_START_DATE": "" -> starting year/date of the first education/school (extract if available; leave empty if not found),
              "1_EDUCATION_END_DATE": "" -> ending year/date of the first education/school (extract if available; leave empty if not found),
              "1_EDUCATION_SCHOOL": "" -> name of the first school/institution (extract if available; leave empty if not found),
              "1_EDUCATION_DESCRIPTION": "" -> optional description (like "Berufsfachschule für Pflegeberufe"); extract if available; else leave empty,
  
              "2_EDUCATION_START_DATE": "" -> starting year/date of the second education/school (extract if available; leave empty if not found),
              "2_EDUCATION_END_DATE": "" -> ending year/date of the second education/school (extract if available; leave empty if not found),
              "2_EDUCATION_SCHOOL": "" -> name of the second school/institution (extract if available; leave empty if not found),
              "2_EDUCATION_DESCRIPTION": "" -> optional description (extract if available; else leave empty),
  
              "3_EDUCATION_START_DATE": "" -> starting year/date of the third education/school (extract if available; leave empty if not found),
              "3_EDUCATION_END_DATE": "" -> ending year/date of the third education/school (extract if available; leave empty if not found),
              "3_EDUCATION_SCHOOL": "" -> name of the third school/institution (extract if available; leave empty if not found),
              "3_EDUCATION_DESCRIPTION": "" -> optional description (extract if available; else leave empty),
  
              "LAST_DEGREE": "" -> final qualification, diploma, or degree achieved (e.g., “Abschluss: Staatlich anerkannte Pflegekraft”); extract if available; else leave empty,
              
              "GROUP_1_TITLE": "" -> the title of the first skill group (if you don’t have it, generate a meaningful and professional group title, such as “Programming Languages” or “Web Technologies”),
              "GROUP_1_POINT_1": "" -> the first point of the first skill group (if not present, generate a valid and relevant point based on GROUP_1_TITLE),
              "GROUP_1_POINT_2": "" -> the second point of the first skill group (if not present, generate a valid and relevant point based on GROUP_1_TITLE),
              "GROUP_1_POINT_3": "" -> the third point of the first skill group (if not present, generate a valid and relevant point based on GROUP_1_TITLE),
              "GROUP_1_POINT_4": "" -> the fourth point of the first skill group (if not present, generate a valid and relevant point based on GROUP_1_TITLE),
              "GROUP_1_POINT_5": "" -> the fifth point of the first skill group (if not present, generate a valid and relevant point based on GROUP_1_TITLE),
              "GROUP_1_POINT_6": "" -> the sixth point of the first skill group (if not present, generate a valid and relevant point based on GROUP_1_TITLE),
              "GROUP_1_POINT_7": "" -> the seventh point of the first skill group (if not present, generate a valid and relevant point based on GROUP_1_TITLE),
              "GROUP_1_POINT_8": "" -> the eighth point of the first skill group (if not present, generate a valid and relevant point based on GROUP_1_TITLE),
              "GROUP_2_TITLE": "" -> the title of the second skill group (if you don’t have it, generate a new and distinct skill group title that is professional and different from GROUP_1_TITLE),
              "GROUP_2_POINT_1": "" -> the first point of the second skill group (if not present, generate a valid and relevant point based on GROUP_2_TITLE),
              "GROUP_2_POINT_2": "" -> the second point of the second skill group (if not present, generate a valid and relevant point based on GROUP_2_TITLE),
              "GROUP_2_POINT_3": "" -> the third point of the second skill group (if not present, generate a valid and relevant point based on GROUP_2_TITLE),
              "GROUP_2_POINT_4": "" -> the fourth point of the second skill group (if not present, generate a valid and relevant point based on GROUP_2_TITLE),
              "GROUP_2_POINT_5": "" -> the fifth point of the second skill group (if not present, generate a valid and relevant point based on GROUP_2_TITLE),
              "GROUP_2_POINT_6": "" -> the sixth point of the second skill group (if not present, generate a valid and relevant point based on GROUP_2_TITLE),
              "GROUP_2_POINT_7": "" -> the seventh point of the second skill group (if not present, generate a valid and relevant point based on GROUP_2_TITLE),
              "GROUP_2_POINT_8": "" -> the eighth point of the second skill group (if not present, generate a valid and relevant point based on GROUP_2_TITLE),
              "GROUP_3_TITLE": "" -> the title of the third skill group (if you don’t have it, generate a new and distinct skill group title that is professional and different from GROUP_1_TITLE and GROUP_2_TITLE),
              "GROUP_3_POINT_1": "" -> the first point of the third skill group (if not present, generate a valid and relevant point based on GROUP_3_TITLE),
              "GROUP_3_POINT_2": "" -> the second point of the third skill group (if not present, generate a valid and relevant point based on GROUP_3_TITLE),
              "GROUP_3_POINT_3": "" -> the third point of the third skill group (if not present, generate a valid and relevant point based on GROUP_3_TITLE),
              "GROUP_3_POINT_4": "" -> the fourth point of the third skill group (if not present, generate a valid and relevant point based on GROUP_3_TITLE),
              "GROUP_3_POINT_5": "" -> the fifth point of the third skill group (if not present, generate a valid and relevant point based on GROUP_3_TITLE),
              "GROUP_3_POINT_6": "" -> the sixth point of the third skill group (if not present, generate a valid and relevant point based on GROUP_3_TITLE),
              "GROUP_3_POINT_7": "" -> the seventh point of the third skill group (if not present, generate a valid and relevant point based on GROUP_3_TITLE),
              "GROUP_3_POINT_8": "" -> the eighth point of the third skill group (if not present, generate a valid and relevant point based on GROUP_3_TITLE),
              "GROUP_4_TITLE": "" -> the title of the fourth skill group (if you don’t have it, generate a new and distinct skill group title that is professional and different from GROUP_1_TITLE, GROUP_2_TITLE, and GROUP_3_TITLE),
              "GROUP_4_POINT_1": "" -> the first point of the fourth skill group (if not present, generate a valid and relevant point based on GROUP_4_TITLE),
              "GROUP_4_POINT_2": "" -> the second point of the fourth skill group (if not present, generate a valid and relevant point based on GROUP_4_TITLE),
              "GROUP_4_POINT_3": "" -> the third point of the fourth skill group (if not present, generate a valid and relevant point based on GROUP_4_TITLE),
              "GROUP_4_POINT_4": "" -> the fourth point of the fourth skill group (if not present, generate a valid and relevant point based on GROUP_4_TITLE),
              "GROUP_4_POINT_5": "" -> the fifth point of the fourth skill group (if not present, generate a valid and relevant point based on GROUP_4_TITLE),
              "GROUP_4_POINT_6": "" -> the sixth point of the fourth skill group (if not present, generate a valid and relevant point based on GROUP_4_TITLE),
              "GROUP_4_POINT_7": "" -> the seventh point of the fourth skill group (if not present, generate a valid and relevant point based on GROUP_4_TITLE),
              "GROUP_4_POINT_8": "" -> the eighth point of the fourth skill group (if not present, generate a valid and relevant point based on GROUP_4_TITLE),
  
              "1_IT_KNOWLEDGE": "" -> one key IT or computer-related skill (e.g., Excel, Word, PowerPoint, Outlook, Photoshop, etc.); MUST generate even if not found in text; single word or short phrase only (no sentence),
              "2_IT_KNOWLEDGE": "" -> another IT or computer-related skill (e.g., Google Sheets, MS Access, Windows OS, etc.); MUST generate even if not found in text; single word or short phrase only (no sentence),
              "3_IT_KNOWLEDGE": "" -> another IT or computer-related skill (e.g., Internet Research, Data Entry, Typing, etc.); MUST generate even if not found in text; single word or short phrase only (no sentence),
              "4_IT_KNOWLEDGE": "" -> another IT or computer-related skill (e.g., Power BI, Outlook, WordPress, etc.); MUST generate even if not found in text; single word or short phrase only (no sentence),
  
              "LANGUAGE_1": "" -> the first language of the CV owner (if you dont have it, leave it empty),
              "1_LEVEL": "" -> the proficiency level of the first language (if you dont have it, leave it empty),
              "LANGUAGE_2": "" -> the second language of the CV owner (if you dont have it, leave it empty),
              "2_LEVEL": "" -> the proficiency level of the second language (if you dont have it, leave it empty),
              "LANGUAGE_3": "" -> the third language of the CV owner (if you dont have it, leave it empty),
              "3_LEVEL": "" -> the proficiency level of the third language (if you dont have it, leave it empty),
              "START_YEAR": "" -> the start year of the education (if you dont have it, leave it empty),
              "START_YEAR": "" -> the start year of the education (if you dont have it, leave it empty),
              "END_YEAR": "" -> the end year of the education (if you dont have it, leave it empty),
              "PROFESSIONAL_AREA": "" -> the professional area of the CV owner (if you dont have it, leave it empty),
              "COMPANY_OR_SCHOOL": "" -> the company or school name (if you dont have it, leave it empty),
              "CITY": "" -> the city of the CV owner (if you dont have it, leave it empty),
              "SUBJECT_1": "" -> the first subject of the CV owner (if you dont have it, leave it empty),
              "SUBJECT_2": "" -> the second subject of the CV owner (if you dont have it, leave it empty),
              "SUBJECT_3": "" -> the third subject of the CV owner (if you dont have it, leave it empty),
              "1_CERTIFICATE": "" -> the first certificate of the CV owner (if you dont have it, leave it empty),
              "2_CERTIFICATE": "" -> the second certificate of the CV owner (if you dont have it, leave it empty),
              "3_CERTIFICATE": "" -> the third certificate of the CV owner (if you dont have it, leave it empty),
              "4_CERTIFICATE": "" -> the fourth certificate of the CV owner (if you dont have it, leave it empty),
              "5_CERTIFICATE": "" -> the fifth certificate of the CV owner (if you dont have it, leave it empty),
              "6_CERTIFICATE": "" -> the sixth certificate of the CV owner (if you dont have it, leave it empty),
              "1_INTEREST": "" -> the first interest of the CV owner (if you dont have it, leave it empty),
              "2_INTEREST": "" -> the second interest of the CV owner (if you dont have it, leave it empty),
              "3_INTEREST": "" -> the third interest of the CV owner (if you dont have it, leave it empty),
              "4_INTEREST": "" -> the fourth interest of the CV owner (if you dont have it, leave it empty),
              "5_INTEREST": "" -> the fifth interest of the CV owner (if you dont have it, leave it empty),
              "6_INTEREST": "" -> the sixth interest of the CV owner (if you dont have it, leave it empty),
              "1_OTHERS": "" -> the first other information of the CV owner (if you dont have it, leave it empty),
              "2_OTHERS": "" -> the second other information of the CV owner (if you dont have it, leave it empty),
              "3_OTHERS": "" -> the third other information of the CV owner (if you dont have it, leave it empty),
              "4_OTHERS": "" -> the fourth other information of the CV owner (if you dont have it, leave it empty),
              "ABOUT_ME": "" ->  Write a compelling and professional brief description about the CV owner in almost 700 characters (not more than 700). 
          } exclusively in this format, if you dont have a value for a key, leave it as an empty string. DO NOT add any extra keys. DO NOT change the keys. DO NOT include any explanations. Do NOT remove any key. ONLY the JSON.
          If some value is not in english, you can keep it in german.
          Don't include anything else than the JSON object in your response.
          You can check the data there you should get the work experience and expertise
          Be precise and accurate with the values you provide.
  
          ⚠️ STRICT INSTRUCTIONS (do not ignore):
              1. You are a deterministic JSON generator. You MUST output **every single key** exactly as defined below.
              2. If any "X_POSITION" key has a non-empty value, then you MUST generate ALL 6 corresponding "X_POINT_n" keys (from POINT_1 to POINT_6). 
              - Do NOT leave them blank.
              - Do NOT skip them.
              - Each must be a **single line**, under 58 characters.
              3. Even if resume text does not provide enough info, you must still create meaningful bullet points related to the role or company context.
      `
    };
    const prompt = await prisma.prompt.upsert({
      where: { id: 1 },
      update: { content: promptData.content },
      create: promptData
    });
    console.log("Prompt seeded successfully:", prompt);
  }

  const adminPassword = await argon2.hash("admin", 10);

  await prisma.user.upsert({
    where: { email: "admin@gmail.com" },
    update: {},
    create: {
      fullName: "Admin",
      email: "admin@gmail.com",
      password: adminPassword,
      role: "ADMIN"
    }
  });

  console.log("Seeding completed");
}

main()
  .catch((err) => {
    console.error("Error seeding:", err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
