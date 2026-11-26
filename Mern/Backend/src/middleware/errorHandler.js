export const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

// every error thrown inside expressAsyncHandler ends up here
export const errorHandler = (error, req, res, next) => {
  let status = res.statusCode >= 400 ? res.statusCode : 500;
  let message = error.message || "Server error";

  if (error.name === "ValidationError") {
    status = 400;
    message = Object.values(error.errors)
      .map((e) => e.message)
      .join(", ");
  } else if (error.code === 11000) {
    status = 409;
    const field = Object.keys(error.keyValue || {})[0] || "value";
    message = `A record with this ${field} already exists`;
  } else if (error.name === "CastError") {
    status = 400;
    message = "Invalid id";
  }

  if (status === 500) console.error(error);
  res.status(status).json({ success: false, message });
};
