module.exports = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: err.message || 'Server error. Please try again later.',
    details: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};
