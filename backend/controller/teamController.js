const Team = require("../models/teamModel");

const createTeam = async (req, res) => {
    try {
        const { teamName, teamLeader, teamMembers } = req.body;

        const team = new Team({
            teamName,
            teamLeader,
            teamMembers
        });

        await team.save();

        res.status(201).json({
            message: "Team created successfully",
            team
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getTeams = async (req, res) => {
    try {
        const teams = await Team.find()
            .populate("teamLeader", "name email")
            .populate("teamMembers", "name email");

        res.status(200).json(teams);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createTeam, getTeams };