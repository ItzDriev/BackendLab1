function verifyAPIKey(req, res, next) {
  const apiKeyFromQuery = req.query.apiKey;

  // CMD to test header
  // curl http://localhost:3000/api/protected -H "x-api-key: my-secret-key"
  // curl http://localhost:3000/api/protected -H "x-api-key: my-super-secret-key"

  //http://localhost:3000/api/protected?apiKey=my-secret-key
  //http://localhost:3000/api/protected?apiKey=my-super-secret-key

  const apiKeyFromHeader = req.headers["x-api-key"];
  const apiKey = apiKeyFromQuery || apiKeyFromHeader;

  const VALID_API_KEY = process.env.API_KEY;

  if (!apiKey) {
    return res.status(401).json({ error: "API key missing" });
  }

  if (apiKey !== VALID_API_KEY) {
    return res.status(403).json({ error: "Invalid API key" });
  }

  next(); // continue to route
}

export default verifyAPIKey;
