const express = require("express");
const { upload } = require("../utilities/multer");
const passport = require("passport");
const authorize = require("../utilities/authorizationMiddleware");
const {
  addAdvertise,
  getAllAdd,
  getSingleAddByCourse,
  addAdvertisetoAllCourse,
  removeAllAdvertisements,
} = require("../controller/advertise-controller");
const router = express.Router();

router.post(
  "/add",
  [
    passport.authenticate("jwt", { session: false }),
    authorize(),
    upload.single("iLink"),
  ],
  addAdvertise
);
router.post(
  "/addtoallcourse",
  [
    passport.authenticate("jwt", { session: false }),
    authorize(),
    upload.single("iLink"),
  ],
  addAdvertisetoAllCourse
);
router.post("/remove", removeAllAdvertisements);
router.get("/alladd", getAllAdd);
router.get("/getonead", getSingleAddByCourse);
module.exports = router;
