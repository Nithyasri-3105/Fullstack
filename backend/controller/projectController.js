
const Project = require("../models/projectModel");
const Team = require("../models/teamModel");

// Add Project
const addProject = async (req, res) => {
    try {
        const { projectName, description, team } = req.body;

        const teamdata = await Team.findById(team);

        if (!teamdata) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        const project = await Project.create({
            projectName,
            description,
            team,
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


// Get All Projects
const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.find()
            .populate({
                path: "team",
                populate: [
                    { path: "teamLeader", select: "name email" },
                    { path: "teamMembers", select: "name email" }
                ]
            });

        res.status(200).json({
            success: true,
            message: "Projects fetched successfully",
            data: projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update Project
const updateProject = async (req, res) => {
    try {
        const { projectName, description, team, id } = req.body;

        const teamdata = await Team.findById(team);

        if (!teamdata) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        const project = await Project.findByIdAndUpdate(
            id,
            {
                projectName,
                description,
                team
            },
            {
                new: true,
                runValidators: true
            }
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

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Project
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

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get My Projects
const getMyProjects = async (req, res) => {
    try {
        const teams = await Team.find({
            $or: [
                { teamMembers: req.user.id },
                { teamLeader: req.user.id }
            ]
        }).select("_id");

        const teamIds = teams.map((team) => team._id);

        const projects = await Project.find({
            team: { $in: teamIds }
        })
        .populate({
            path: "team",
            populate: [
                { path: "teamLeader", select: "name email" },
                { path: "teamMembers", select: "name email" }
            ]
        });

       const result = projects.map((project) => {
    console.log("User ID:", String(req.user.id));
    console.log("Leader ID:", String(project.team.teamLeader._id));

    return {
        ...project.toObject(),
        isTeamLeader:
            String(project.team.teamLeader._id) === String(req.user.id)
    };
});

        res.status(200).json({
            success: true,
            message: "My projects fetched successfully",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const updateProjectStatus = async (req, res) => {
    try {
        const { projectId, status } = req.body;

        const project = await Project.findById(projectId)
            .populate({
                path: "team",
                populate: {
                    path: "teamLeader",
                    select: "_id name"
                }
            });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const leaderId = String(project.team.teamLeader._id);
        const userId = String(req.user.id);

        console.log("User ID:", userId);
        console.log("Leader ID:", leaderId);

        if (leaderId !== userId) {
            return res.status(403).json({
                success: false,
                message: "Only Team Leader can update project status"
            });
        }

        project.status = status;
        await project.save();

        res.status(200).json({
            success: true,
            message: "Project status updated successfully",
            data: project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addProject,
    getAllProjects,
    updateProject,
    deleteProject,
    getMyProjects,updateProjectStatus
};
