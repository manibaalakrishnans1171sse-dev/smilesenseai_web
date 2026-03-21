const successResponse = (res, message, data = null, statusCode = 200) => {
    return res.status(statusCode).json({
        status: 'success',
        message,
        data
    });
};

const errorResponse = (res, message, statusCode = 500) => {
    // If we want to return errors inside a standard uniform format
    return res.status(statusCode).json({
        status: 'error',
        message
    });
};

module.exports = {
    successResponse,
    errorResponse
};
