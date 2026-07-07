const Task = require("../models/tasks");

// GET all tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            user: req.user.id
        });

        res.json(tasks);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// CREATE task
const createTask = async (req, res) => {

    try {

        const task = new Task({

    title: req.body.title,

    description: req.body.description,

    priority: req.body.priority,

    dueDate: req.body.dueDate,

    category: req.body.category,

    user: req.user.id

});

        const savedTask = await task.save();

        res.status(201).json(savedTask);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// UPDATE task
const updateTask = async (req, res) => {

    try {

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        );

        res.json(updatedTask);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

// DELETE task
const deleteTask = async (req, res) => {

    try {

        await Task.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "Task deleted successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

module.exports = {

    getTasks,
    createTask,
    updateTask,
    deleteTask

};