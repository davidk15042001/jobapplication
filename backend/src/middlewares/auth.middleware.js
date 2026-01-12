const { getSessionById, destroySessionToken, refreshSessionExpiry, getUserRoleById } = require("../modules/auth/auth.db.js");
const { hashToken } = require("../modules/auth/auth.service.js");

const SLIDING_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000 // 7 days

const requireAuth = async (req, res, next) => {
    try {
        const sessionId = req.cookies?.sid;
        console.log("session token:", sessionId);
        
        if (!sessionId) {
            return res
            .status(401)
            .json({ message: "Unauthorized request" });
        }
        
        const hashedSessionId = hashToken(sessionId)

        const session = await getSessionById(hashedSessionId);

        if (!session) {
            return res
            .status(401)
            .json({
                success: false,
                message: "Invalid or expired session",
            });
        }

        const now = new Date();

        if ((session.absoluteExp) && (now > session.absoluteExp)) {
            await destroySessionToken(session.sessionToken);
            return res
            .status(401)
            .json({
                success: false,
                message: "Session expired",
            });
        }

        if ((session.expiresAt) && (now > session.expiresAt)) {
            await destroySessionToken(session.sessionToken);
            return res
            .status(401)
            .json({
                success: false,
                message: "Session expired",
            });
        }

        const newExpiresAt = new Date(Date.now() + SLIDING_EXPIRY_MS);
        await refreshSessionExpiry(session.sessionToken, newExpiresAt);
        const userRole = await getUserRoleById(session.userId)
        req.user = { id: session.userId, role: userRole.role };

        next();
    } catch (err) {
        console.error("Auth error:", err);
        return res
        .status(500)
        .json({
            success: false,
            message: "Internal server error",
        });
    }
}

module.exports = { requireAuth };