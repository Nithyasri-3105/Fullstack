const express = require("express")
const router = express.Router();

const { getusers,getuserbyId, updateuserprofile} = require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");


router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)

router.get("/getuserbyid",
    authmiddleware,
    getuserbyId
)

router.patch("/updateuser",
    authmiddleware,
    authorizedrole("admin"),
        updateuserprofile
    
)

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfilePhoto
);


router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfilePhoto
);


module.exports=router;
