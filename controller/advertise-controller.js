const Course = require("../model/Course");
const fs = require("fs");
const { default: mongoose, mongo } = require("mongoose");
const Advertise = require("../model/Advertise");
const ObjectId = mongoose.Types.ObjectId;

const addAdvertise = async (req, res, next) => {
  const { courseId, forwardingLink } = req.body;
  let courseIdObj;

  try {
    courseIdObj = new mongoose.Types.ObjectId(courseId);
  } catch (err) {
    return res.status(400).json("Invalid courseId.");
  }

  const file = req.file;
  if (!file) {
    return res.status(404).json("Image not uploaded.");
  }

  const iLinkPath = "uploads/".concat(file.filename);

  try {
    const doc = await Advertise.findOneAndUpdate(
      { courseId: courseIdObj }, // filter
      { courseId: courseIdObj, iLink: iLinkPath, forwardingLink }, // update
      { new: true, upsert: true } // options -> return updated doc, create if not exist
    );

    return res.status(201).json(doc);
  } catch (err) {
    //console.error(err);
    return res.status(500).json("Something went wrong!");
  }
};

const addAdvertisetoAllCourse = async (req, res, next) => {
  const { forwardingLink } = req.body;
  console.log(req.body);

  const file = req.file;
  if (!file) {
    return res.status(404).json("Image not uploaded.");
  }

  const iLinkPath = "uploads/".concat(file.filename);
  let allCourses;
  try {
    // get all courses
    allCourses = await Course.find({}, "_id"); // only need _id
  } catch (err) {
    console.error(err);
    return res.status(500).json("Something went wrong!");
  }
  // console.log(allCourses)
  let courseIdObj;
  let responses = [];
  for (let i = 0; i < allCourses.length; i++) {
    // console.log(i);
    try {
      courseIdObj = new mongoose.Types.ObjectId(allCourses[i]._id);
      const doc = await Advertise.findOneAndUpdate(
        { courseId: courseIdObj }, // filter
        { courseId: courseIdObj, iLink: iLinkPath, forwardingLink }, // update
        { new: true, upsert: true } // options -> return updated doc, create if not exist
      );
      responses.push(doc);
    } catch (err) {
      //console.error(err);
      return res.status(500).json("Something went wrong!");
    }
  }
  // console.log(responses.length);
  // console.table(responses);
  return res.status(201).json(responses);
};

const getAllAdd = async (req, res, next) => {
  let data = [];
  try {
    data = await Advertise.find()
      .populate("courseId") // populate courseId with full course object
      .exec();
  } catch (error) {
    return res.status(400).json("Something went wrong");
  }
  return res.status(200).json(data);
};

const getSingleAddByCourse = async (req, res, next) => {
  const { courseId } = req.query;
  let courseIdObj = new mongoose.Types.ObjectId(courseId);
  let data;
  try {
    data = await Advertise.findOne({ courseId: courseIdObj });
  } catch (error) {
    return res.status(400).json("Something went wrong");
  }
  return res.status(200).json(data);
};

const removeAllAdvertisements = async (req, res, next) => {
  try {
    const result = await Advertise.deleteMany({}); // removes all entries

    return res.status(200).json({
      message: "All advertisements removed successfully.",
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json("Something went wrong while removing advertisements!");
  }
};

exports.addAdvertise = addAdvertise;
exports.removeAllAdvertisements = removeAllAdvertisements;
exports.addAdvertisetoAllCourse = addAdvertisetoAllCourse;
exports.getAllAdd = getAllAdd;
exports.getSingleAddByCourse = getSingleAddByCourse;
