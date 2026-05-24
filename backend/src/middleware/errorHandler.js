export function notFound(req, res) {
  res.status(404).json({ message: `Not Found - ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  const status = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(status).json({ message: err.message || 'Server Error' });
}
