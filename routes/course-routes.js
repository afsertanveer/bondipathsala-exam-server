const express = require("express");
const authorize = require("../utilities/authorizationMiddleware");
const passport = require("passport");
const {
  createCourse,
  getCourse,
  getAllCourse,
  getAllCourseAdmin,
  updateStatusCourse,
  updateSingle,
  deactivateCourse,
  deactivateStudent,
  getAllCourseSearch,
  addCourseFromOutside,
  editCourseName,
  publicSingleCourse,
} = require("../controller/course-controller");
const { check_public_password } = require("../utilities/publicPasswordChecker");
const router = express.Router();

//public route

router.get("/public/getcourse", check_public_password, publicSingleCourse);
router.post("/public/addcourse", check_public_password, addCourseFromOutside);
router.put("/public/editcourse", check_public_password, editCourseName);

//private route

router.post(
  "/createcourse",
  [passport.authenticate("jwt", { session: false }), authorize()],
  createCourse
);
router.get(
  "/getcourse",
  [passport.authenticate("jwt", { session: false }), authorize()],
  getCourse
);
router.get(
  "/getallcourse",
  [passport.authenticate("jwt", { session: false }), authorize()],
  getAllCourse
);
router.get(
  "/getallcourseadmin",
  [
    passport.authenticate("jwt", { session: false }),
    authorize(["superadmin", "moderator", "teacher"]),
  ],
  getAllCourseAdmin
);
router.put(
  "/deactivatecourse",
  [passport.authenticate("jwt", { session: false }), authorize()],
  deactivateCourse
);
router.put(
  "/deactivatestudent",
  [passport.authenticate("jwt", { session: false }), authorize()],
  deactivateStudent
);

router.put(
  "/updatesingle",
  [passport.authenticate("jwt", { session: false }), authorize()],
  updateSingle
);
router.post(
  "/updateStatusCourse",
  [passport.authenticate("jwt", { session: false }), authorize()],
  updateStatusCourse
);
router.get(
  "/getallcoursesearch",
  [passport.authenticate("jwt", { session: false }), authorize()],
  getAllCourseSearch
);

module.exports = router;
