function notFound(req, res, next) {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found.`
  });
}

function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({ success: false, message: messages.join(" ") });
  }

  if (error.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid ID supplied." });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "A record with this unique value already exists."
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error."
  });
}

module.exports = { notFound, errorHandler };
