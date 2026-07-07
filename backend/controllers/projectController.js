const Project = require("../models/projects");

// Get all projects
const getProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            user: req.user.id
        });

        res.json(projects);

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

// Create project
const createProject = async (req, res) => {
    try {

        const project = new Project({
            name: req.body.name,
            description: req.body.description,
            color: req.body.color,
            icon: req.body.icon,
            user: req.user.id
        });

        await project.save();

        res.status(201).json(project);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }
};

module.exports = {
    getProjects,
    createProject
};