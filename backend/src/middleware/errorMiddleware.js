const { errorResponse } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
    console.error(err.stack); // Log standard error to server terminal for debugging

    const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
    return errorResponse(res, err.message || 'Internal Server Error', statusCode);
};

module.exports = {
    errorHandler
};
