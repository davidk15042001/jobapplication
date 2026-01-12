const COOKIE_NAME = process.env.SESSION_COOKIE_NAME || "sid";

function getCookieOptions() {
    console.log("session max age:", process.env.SESSION_ABSOLUTE_MAX_AGE);
    return {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        path: "/",
        maxAge: parseInt(process.env.SESSION_ABSOLUTE_MAX_AGE || "2592000000"),
    };
}

function setSessionCookie(res, token) {
    const options = getCookieOptions();
    res.cookie(COOKIE_NAME, token, options);
}

function clearSessionCookie(res) {
    res.clearCookie(COOKIE_NAME, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        path: "/",
    });
}

module.exports = {
    COOKIE_NAME,
    getCookieOptions,
    setSessionCookie,
    clearSessionCookie,
};