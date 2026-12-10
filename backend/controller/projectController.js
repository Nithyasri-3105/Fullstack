
const Project = require("../models/projectModel");
const User = require("../models/user");

// Add Project
const addProject = async (req, res) => {
    try {
        const { projectName, description, teamLeader, teamMembers } = req.body;

        // Check team leader
        const leader = await User.findById(teamLeader);

        if (!leader) {
            return res.status(404).json({
                success: false,
                message: "Team leader not found"
            });
        }

        // Include team leader in team members
        const members = [...new Set([...teamMembers, teamLeader])];

        // Check whether all members exist
        const users = await User.find({
            _id: { $in: members }
        });

        if (users.length !== members.length) {
            return res.status(404).json({
                success: false,
                message: "Some team members not found"
            });
        }

        // Create project
        const project = await Project.create({
            projectName,
            description,
            teamLeader,
            teamMembers: members,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find()
            .populate("teamLeader", "name email")
            .populate("teamMembers", "name email");

        res.status(200).json({
            success: true,
            message: "Projects fetched successfully",
            data: projects
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateProject = async (req, res) => {
    try {
        const { projectName, description, teamLeader, teamMembers = [] } = req.body;

        const leader = await User.findById(teamLeader);

        if (!leader) {
            return res.status(404).json({
                success: false,
                message: "Team leader not found"
            });
        }

        const members = [...new Set([...teamMembers, teamLeader])];

        const users = await User.find({
            _id: { $in: members }
        });

        if (users.length !== members.length) {
            return res.status(404).json({
                success: false,
                message: "Some team members not found"
            });
        }
const project = await Project.findByIdAndUpdate(
    req.body.id,
    {
        projectName,
        description,
        teamLeader,
        teamMembers: members
    },
    { new: true, runValidators: true }
);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: project
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.body.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getMyProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            teamMembers: req.user.id
        })
        .populate("teamLeader", "name email")
        .populate("teamMembers", "name email");

        res.status(200).json({
            success: true,
            message: "My projects fetched successfully",
            data: projects
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
module.exports = { addProject,getAllProjects,updateProject,deleteProject,getMyProjects };
