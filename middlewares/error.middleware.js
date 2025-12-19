const errorHandler = (err, req, res, next) => {
res.status(500).json({ error: err.message || 'Server error' });
};


export default errorHandler;