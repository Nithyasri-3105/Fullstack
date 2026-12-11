
const Task = require("../models/taskModel");
const User = require("../models/user")
const Project = require("../models/projectModel");
// ADD TASK

const addTask = async (req, res) => {
    try {
        const {
            title,
            description,
            project,
            assignedTo,
            priority,
            dueDate
        } = req.body;

        const projectData = await Project.findById(project)
            .populate("team");

        if (!projectData) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const team = await require("../models/teamModel").findById(
            projectData.team._id
        );

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        const memberExists = team.teamMembers.some(
            (member) => member.toString() === assignedTo
        );

        if (!memberExists) {
            return res.status(400).json({
                success: false,
                message: "User is not a member of this project team"
            });
        }

        const task = await Task.create({
            title,
            description,
            project,
            assignedTo,
            priority,
            dueDate,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET ALL TASKS
const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find()
            .populate("assignedTo", "name email")
            .populate("createdBy", "name email")
            .populate("project", "projectName");

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// UPDATE TASK STATUS

const updateTaskStatus = async (req, res) => {
    try {
        const { taskId, status } = req.body;

        const updatedtask = await Task.findOneAndUpdate(
            {
                _id: taskId,
                assignedTo: req.user.id
            },
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedtask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: updatedtask
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getMyTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            assignedTo: req.user.id
        })
        .populate("assignedTo", "name email")
        .populate("project", "projectName");

        res.status(200).json({
            success: true,
            message: "My tasks fetched successfully",
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    addTask,
    getAllTasks,
    getMyTasks,
    updateTaskStatus
};
