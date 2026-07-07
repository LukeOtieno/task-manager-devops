const { body, validationResult } = require("express-validator");

const taskValidation = [

    body("title")
        .trim()
        .notEmpty()
        .withMessage("Task title is required")
        .isLength({ max: 100 })
        .withMessage("Task title cannot exceed 100 characters"),

    (req, res, next) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(400).json({
                errors: errors.array()
            });

        }

        next();

    }

];

module.exports = {
    taskValidation
};