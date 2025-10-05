const express = require("express");
const { upload } = require("../utilities/multer");
const passport = require("passport");
const authorize = require("../utilities/authorizationMiddleware");
const router = express.Router();
const {
  addStudentToCourse,
  getStudentByCourse,
  getCourseByStudent,
  getCourseByReg,
  changeStatus,
  addStudentToCourseFromMainSite,
} = require("../controller/coursevsstudent-controller");
const { check_public_password } = require("../utilities/publicPasswordChecker");

// public routes

router.post(
  "/public/addstudenttocourse",
  check_public_password,
  addStudentToCourseFromMainSite
);

// private routes

router.post(
  "/addstudenttocourse",
  [
    passport.authenticate("jwt", { session: false }),
    authorize(),
    upload.single("excelFile"),
  ],
  addStudentToCourse
);
router.get(
  "/getstudentbycourse",
  [passport.authenticate("jwt", { session: false }), authorize()],
  getStudentByCourse
);
//student
router.get(
  "/getcoursebystudent",
  [passport.authenticate("jwt", { session: false }), authorize()],
  getCourseByStudent
);
router.get("/getcoursebyreg", getCourseByReg);

router.post(
  "/changestatus",
  [passport.authenticate("jwt", { session: false }), authorize()],
  changeStatus
);
module.exports = router;
