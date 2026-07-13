const API_KEY = "nodegoat-secure-api-key-2026";

const apiKeyAuth = (req, res, next) => {
    const apiKey = req.headers["x-api-key"];

    if (!apiKey) {
        return res.status(401).json({
            error: "API key missing. Include x-api-key in your request headers."
        });
    }

    if (apiKey !== API_KEY) {
        return res.status(403).json({
            error: "Invalid API key."
        });
    }

    next();
};

module.exports = apiKeyAuth;