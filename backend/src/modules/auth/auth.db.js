const prisma = require("../../prisma/client.js");

const createNewUser = async (fullName, email, password) => {
    try {
        const user = await prisma.user.create({
            data: {
                fullName,
                email,
                password
            }
        });
        return user;
    } catch (error) {
        console.error("Prisma error:", error);
        throw new Error("Failed to create new user");
    }
}

const getUserById = async (userId) => {
    try {
        return await prisma.user.findUnique({
            where: { id: userId }
        })
    } catch (error) {
        console.error("Prisma error:", error);
        throw new Error("Failed to find user by id");
    }
}

const getUserRoleById = async (userId) => {
    try {
        const role = await prisma.user.findUnique({
            where: { id: userId },
            select: { role: true }
        });
        return role;
    } catch (error) {
        console.error("Prisma error:", error);
        throw new Error("Failed to get user role by id");
    }
}

const getUserByEmail = async (email) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                email
            }
        });
        return user;
    } catch (error) {
        console.error("Prisma error:", error);
        throw new Error("Failed to find user by email");
    }
}

const getSessionById = async (sessionToken) => {
    try {
        const session = await prisma.session.findUnique({
            where: { sessionToken }
        });
        return session;
    } catch (error) {
        console.error("Prisma error:", error);
        throw new Error("Failed to get session");
    }
}

const storeSessionToken = async (userId, sessionToken, expiresAt, absoluteExp, userAgent, ipAddress) => {
    try {
        return await prisma.session.create({
            data: {
                userId,
                sessionToken,
                expiresAt,
                absoluteExp,
                userAgent,
                ipAddress
            }
        });
    } catch (error) {
        console.error("Prisma error:", error);
        throw new Error("Failed to store session token");
    }
}

const destroySessionToken = async (sessionToken) => {
    try {
        return await prisma.session.delete({
            where: { sessionToken }
        })
    } catch (error) {
        console.error("Prisma error:", error);
        throw new Error("Failed to delete session token");
    }
}

const refreshSessionExpiry = async (sessionToken, expiresAt) => {
    try {
        await prisma.session.update({
            where: { sessionToken },
            data: { expiresAt },
        })
    } catch (error) {
        console.error("Prisma error:", error);
        throw new Error("Failed to refresh session expiry");
    }
}

const findRefreshToken = async (refreshToken) => {
    try {
        return await prisma.refreshToken.findUnique({
            where: { token: refreshToken },
            include: { user: true }
        });
    } catch (error) {
        console.error("Prisma error:", error);
        throw new Error("Failed to get refresh token");
    }
}

module.exports = {
    createNewUser,
    getUserById,
    getUserRoleById,
    getUserByEmail,
    getSessionById,
    storeSessionToken,
    destroySessionToken,
    refreshSessionExpiry,
    findRefreshToken,
};