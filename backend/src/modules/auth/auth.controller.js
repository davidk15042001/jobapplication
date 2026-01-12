const { encryptPassword, verifyPassword, generateSessionToken, hashToken } = require("./auth.service.js");
const { createNewUser, getUserById, getUserByEmail, storeSessionToken, destroySessionToken } = require("./auth.db.js");
const { setSessionCookie, COOKIE_NAME } = require("../../utils/cookies.js");

const { SESSION_MAX_AGE, SESION_ABSOLUTE_MAX_AGE } = process.env;

const SLIDING_MS = parseInt(SESSION_MAX_AGE || "604800000");  // 7 days
const ABSOLUTE_MS = parseInt(SESION_ABSOLUTE_MAX_AGE || "2592000000");  // 30 days

const signup = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        const userExists = await getUserByEmail(email);
    
        if(userExists) {
            return res.status(409).json({
                success: false,
                message: "User already exists",
            });
        }
    
        const hashedPassword = await encryptPassword(password);
        const user = await createNewUser(fullName, email, hashedPassword);

        console.log("New User registered:", user);

        return res
        .status(201)
        .json({
            success: true,
            user,
            message: "User created successfully"
        });
    } catch (error) {
        console.error("Error while signup:", error);
        return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        });
    }
};

const signin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userAgent = req.headers["user-agent"];
        const ipAddress = req.ip;

        const user = await getUserByEmail(email);
        if (!user) {
            throw new Error("User does not exist");
        }
        const hashedPassword = user.password;
        
        if(!(await verifyPassword(password, hashedPassword))) {
            return res.status(400).json({
                success: false,
                message: "Incorrect password",
            });
        }

        const rawToken = generateSessionToken();
        const hashedToken = hashToken(rawToken);

        const now = new Date();
        const expiresAt = new Date(now.getTime() + SLIDING_MS);
        const absoluteExp = new Date(now.getTime() + ABSOLUTE_MS);

        await storeSessionToken(user.id, hashedToken, expiresAt, absoluteExp, userAgent, ipAddress);

        setSessionCookie(res, rawToken);

        console.log("User logged in:", user);

        return res 
        .status(200)
        .json({
            success: true,
            message: "User logged in successfully",
            data: {
                id: user.id,
                email: user.email,
                name: user.fullName,
                role: user.role,
            },
        });
    } catch (error) {
        console.error("Error while signin:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const logout = async (req, res) => {
    try {
        const rawToken = req.cookies[COOKIE_NAME];
        if (rawToken) {
            const hashedToken = hashToken(rawToken);
            await destroySessionToken(hashedToken);
        }
        return res 
        .status(200)
        .json({
            success: true,
            message: "User logged out successfully"
        });
    } catch (error) {
        console.error("Error while logging out:", error);
        return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        });
    }
};

const getMe = async (req, res) => {
    try {
        const { id } = req.user;
        const user = await getUserById(id);
        return res
        .status(200)
        .json({
            success: true,
            message: "",
            data: user
        });
    } catch (error) {
        console.error("Error while token:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

module.exports = { signup, signin, logout, getMe };