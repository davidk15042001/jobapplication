const argon2 = require("argon2");
const crypto = require("crypto");

async function encryptPassword(password) {
    const hashedPassword = await argon2.hash(password);
    return hashedPassword;
}

async function verifyPassword(password, hashedPassword) {
    const result = await argon2.verify(hashedPassword, password);
    return result;
}

function generateSessionToken() {
    return crypto.randomBytes(32).toString("hex");
}

function hashToken(token) {
    return crypto.createHash("sha256").update(token).digest("hex");
}

module.exports = {
    encryptPassword,
    verifyPassword,
    generateSessionToken,
    hashToken,
}