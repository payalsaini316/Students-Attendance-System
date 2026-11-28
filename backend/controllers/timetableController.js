
const Timetable = require("../models/Timetable");

// Normalize class and section values
const normalizeClass = (value) => {
  return String(value || "")
    .replace(/^class\s*/i, "")
    .trim();
};

const normalizeSection = (value) => {
  return String(value || "")
    .replace(/^section\s*/i, "")
    .trim()
    .toUpperCase();
};

// GET: Fetch timetable
const getTimetable = async (req, res) => {
  try {
    let { className, section, day } = req.query;

    // Students can only view their own class timetable
    if (req.user.role === "student") {
      className = req.user.className;
      section = req.user.section;
    }

    className = normalizeClass(className);
    section = normalizeSection(section);

    if (!className || !section) {
      return res.status(400).json({
        success: false,
        message: "Student class or section is missing from account."
      });
    }

    const filter = {
      className,
      section
    };

    if (day) {
      filter.day = day;
    }

    const records = await Timetable.find(filter).sort({
      day: 1
    });

    return res.status(200).json({
      success: true,
      records
    });

  } catch (error) {
    console.error("Get Timetable Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// POST: Add or replace timetable
const saveTimetable = async (req, res) => {
  try {
    const { day, periods } = req.body;

    const className = normalizeClass(req.body.className);
    const section = normalizeSection(req.body.section);

    if (!className || !section || !day || !Array.isArray(periods)) {
      return res.status(400).json({
        success: false,
        message: "Class, section, day and periods are required."
      });
    }

    const record = await Timetable.findOneAndUpdate(
      { className, section, day },
      { $set: { periods } },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    return res.status(200).json({
      success: true,
      message: "Timetable saved successfully!",
      record
    });

  } catch (error) {
    console.error("Save Timetable Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// PUT: Update timetable
const updateTimetable = async (req, res) => {
  try {
    const { periods } = req.body;

    if (!Array.isArray(periods)) {
      return res.status(400).json({
        success: false,
        message: "Periods must be an array."
      });
    }

    const record = await Timetable.findByIdAndUpdate(
      req.params.id,
      { $set: { periods } },
      {
        new: true,
        runValidators: true
      }
    );

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Timetable not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Timetable updated successfully!",
      record
    });

  } catch (error) {
    console.error("Update Timetable Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE: Delete timetable
const deleteTimetable = async (req, res) => {
  try {
    const record = await Timetable.findByIdAndDelete(req.params.id);

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Timetable not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Timetable deleted successfully!"
    });

  } catch (error) {
    console.error("Delete Timetable Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getTimetable,
  saveTimetable,
  updateTimetable,
  deleteTimetable
};
