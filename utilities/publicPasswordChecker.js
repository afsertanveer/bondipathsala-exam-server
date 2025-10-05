exports.check_public_password = (req, res, next) => {
  const apiPassword = req.headers["x-api-password"];
  if (
    apiPassword &&
    apiPassword !== "FUYYAq71K6EMlEdGiz7Ro7Knc3mbTubGuf9KMPSz"
  ) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
};
