const {messages} = require("@messages");
exports.handleError = (res, error, message = messages.error.server, statusCode = 500) => {
    res.render("error", {statusCode, message, error});
};