// Lightweight error class so controllers can throw with an explicit
// HTTP status, and a single error-handling middleware can map every
// thrown error to the correct response shape and status header.
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;
