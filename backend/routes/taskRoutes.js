const express = require("express");

const router = express.Router();

const {
    addTask,
    getAllTasks,
    getMyTasks,
    updateTaskStatus
} = require("../controller/taskController");

const authmiddleware = require("../middleware/authmiddleware");
const rolemiddleware = require("../middleware/rolemiddleware");

// Admin only
router.post("/add", authmiddleware, rolemiddleware("admin"), addTask);

router.get("/all", authmiddleware, rolemiddleware("admin"), getAllTasks);

// User only
router.get("/mytasks", authmiddleware, rolemiddleware("user"), getMyTasks);

router.patch("/status", authmiddleware, rolemiddleware("user"), updateTaskStatus);

module.exports = router;