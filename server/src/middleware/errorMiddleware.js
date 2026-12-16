
const errorMiddleware = (error, req, res, next) => {
  console.error("API Error:", error.message);

  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal server error.";

  // Mongoose validation errors
  if (error.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(", ");
  }

  // Invalid MongoDB ID
  if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format.";
  }

  // Invalid JSON request body
  if (error instanceof SyntaxError && error.status === 400) {
    statusCode = 400;
    message = "Invalid JSON request body.";
  }

  // MongoDB duplicate key error
  if (error.code === 11000) {
    statusCode = 409;
    message = "A record with this information already exists.";
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorMiddleware;
