const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
    taskValidation
} = require("../validation/taskValidation");

const {

    getTasks,
    createTask,
    updateTask,
    deleteTask

} = require("../controllers/taskController");

router.get(
    "/tasks",
    authMiddleware,
    getTasks
);

router.post(
    "/tasks",
    authMiddleware,
    taskValidation,
    createTask
);

router.put(
    "/tasks/:id",
    authMiddleware,
    updateTask
);

router.delete(
    "/tasks/:id",
    authMiddleware,
    deleteTask
);

module.exports = router;