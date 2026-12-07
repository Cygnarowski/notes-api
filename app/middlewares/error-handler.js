import ApiError from "../utils/ApiError.js";
import apiLogger from "../utils/logger.js";

export function errorHandler(err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      status: "error",
      message: "Invalid JSON format",
    });
  }

  if (err instanceof ApiError) {
    if (err.statusCode >= 500 && err.statusCode < 600) {
      logServerError(err, req, err.statusCode);
      return res.status(err.statusCode).json({
        status: err.status,
        message: "Internal server error",
      });
    }
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      status: "error",
      message: err.message,
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      status: "error",
      message: "Invalid note id",
    });
  }

  logServerError(err, req, 500);

  return res.status(500).json({
    status: "error",
    message: "Internal server error",
  });
}

function logServerError(err, req, statusCode) {
  apiLogger.error(
    {
      err,
      method: req.method,
      requestUrl: req.path,
      statusCode,
    },
    "Unhandled application error",
  );
}
