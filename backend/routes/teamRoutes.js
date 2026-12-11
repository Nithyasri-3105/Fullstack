const express = require("express");
const router = express.Router();

const { createTeam, getTeams } = require("../controller/teamController");

const authmiddleware = require("../middleware/authmiddleware");
const rolemiddleware = require("../middleware/rolemiddleware");

router.post("/create", authmiddleware, rolemiddleware("admin"), createTeam);

router.get("/all", authmiddleware, rolemiddleware("admin"), getTeams);

module.exports = router;