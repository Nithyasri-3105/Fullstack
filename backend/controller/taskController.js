
const Task = require("../models/taskModel");
const User = require("../models/user")
// ADD TASK
const addTask = async (req, res) => {
    try {
        const {
            title,
            description,
            assignedTo,
            priority,
            dueDate
        } = req.body;

        const user = await User.findOne({
    name: assignedTo.trim()
});

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const task = await Task.create({
            title,
            description,
            assignedTo: user._id,
            createdBy: req.user.id,
            priority,
            dueDate
        });

        res.status(201).json({
            success: true,
            message: "Task added successfully",
            task
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL TASKS
const getAllTasks = async (req, res) => {
    try {
        const taskdata = await Task.find();

        res.status(200).json({
            success: true,
            message: "All tasks fetched successfully",
            data: taskdata
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET MY TASKS
const getMyTasks = async (req, res) => {
    try {
        const taskdata = await Task.find({
            assignedTo: req.user.id
        });

        res.status(200).json({
            success: true,
            message: "My tasks fetched successfully",
            data: taskdata
        });
    }
    catch (error) {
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

module.exports = {
    addTask,
    getAllTasks,
    getMyTasks,
    updateTaskStatus
};
