
const errorMiddleware = (err, req, res, next) => {
    console.error(err.message);

    if (err.name === "CastError") {
        return res.status(400).json({
            message: "Invalid ID format"
        });
    }

    if (err.code === 11000) {
        return res.status(409).json({
            message: "Duplicate value. This record already exists."
        });
    }

    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: err.message
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
};

module.exports = errorMiddleware;
