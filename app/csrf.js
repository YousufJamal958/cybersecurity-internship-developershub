const crypto = require("crypto");

const generateToken = () => {
    return crypto.randomBytes(32).toString("hex");
};

const csrfMiddleware = (req, res, next) => {
    if (!req.session.csrfToken) {
        req.session.csrfToken = generateToken();
    }
    res.locals.csrfToken = req.session.csrfToken;
    next();
};

const csrfValidate = (req, res, next) => {
    if (["POST", "PUT", "DELETE"].includes(req.method)) {
        const token = req.body._csrf;
        if (!token || token !== req.session.csrfToken) {
            return res.status(403).send("Oops..\nForbiddenError: invalid CSRF token - request blocked");
        }
        req.session.csrfToken = generateToken();
    }
    next();
};

module.exports = { csrfMiddleware, csrfValidate };