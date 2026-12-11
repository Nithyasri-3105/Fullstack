
const express = require("express");
const router = express.Router();

const { addProject,getAllProjects,updateProject,deleteProject,getMyProjects,updateProjectStatus} = require("../controller/projectController");

const authmiddleware = require("../middleware/authmiddleware");
const rolemiddleware = require("../middleware/rolemiddleware");

// Admin - Add Project
router.post(
    "/add",
    authmiddleware,
    rolemiddleware("admin"),
    addProject
);

router.get("/all", authmiddleware, rolemiddleware("admin"), getAllProjects);

router.put("/update", authmiddleware, rolemiddleware("admin"), updateProject);

router.delete("/delete", authmiddleware, rolemiddleware("admin"), deleteProject);
router.get("/myprojects", authmiddleware, rolemiddleware("user"), getMyProjects);
router.patch("/status", authmiddleware, rolemiddleware("user"), updateProjectStatus);
module.exports = router;
