
const User = require("../models/User");

// ===============================
// GET ALL PENDING STAFF REQUESTS
// ===============================
const getPendingStaff = async (req, res) => {
  try {
    const staff = await User.find({
      role: "staff",
      isApproved: false
    }).select("-password");

    res.status(200).json({ staff });

  } catch (error) {
    console.error("Get Pending Staff Error:", error);

    res.status(500).json({
      message: "Failed to fetch staff requests"
    });
  }
};

// ===============================
// APPROVE STAFF
// ===============================
const approveStaff = async (req, res) => {
  try {
    const staff = await User.findOneAndUpdate(
      {
        _id: req.params.id,
        role: "staff",
        isApproved: false
      },
      { isApproved: true },
      { returnDocument: "after" }
    ).select("-password");

    if (!staff) {
      return res.status(404).json({
        message: "Pending staff request not found"
      });
    }

    res.status(200).json({
      message: "Staff approved successfully",
      staff
    });

  } catch (error) {
    console.error("Approve Staff Error:", error);

    res.status(500).json({
      message: "Failed to approve staff"
    });
  }
};

// ===============================
// REJECT STAFF
// ===============================
const rejectStaff = async (req, res) => {
  try {
    const staff = await User.findOneAndDelete({
      _id: req.params.id,
      role: "staff",
      isApproved: false
    });

    if (!staff) {
      return res.status(404).json({
        message: "Pending staff request not found"
      });
    }

    res.status(200).json({
      message: "Staff request rejected"
    });

  } catch (error) {
    console.error("Reject Staff Error:", error);

    res.status(500).json({
      message: "Failed to reject staff"
    });
  }
};


// ===============================
// GET ALL PENDING STUDENT REQUESTS
// ===============================
const getPendingStudents = async (req, res) => {
  try {
    const students = await User.find({
      role: "student",
      isApproved: false
    }).select("-password");

    res.status(200).json({ students });

  } catch (error) {
    console.error("Get Pending Students Error:", error);

    res.status(500).json({
      message: "Failed to fetch student requests"
    });
  }
};


// ===============================
// APPROVE STUDENT
// ===============================
const approveStudent = async (req, res) => {
  try {
    const student = await User.findOneAndUpdate(
      {
        _id: req.params.id,
        role: "student",
        isApproved: false
      },
      { isApproved: true },
      { returnDocument: "after" }
    ).select("-password");

    if (!student) {
      return res.status(404).json({
        message: "Pending student request not found"
      });
    }

    res.status(200).json({
      message: "Student approved successfully",
      student
    });

  } catch (error) {
    console.error("Approve Student Error:", error);

    res.status(500).json({
      message: "Failed to approve student"
    });
  }
};


// ===============================
// REJECT STUDENT
// ===============================
const rejectStudent = async (req, res) => {
  try {
    const student = await User.findOneAndDelete({
      _id: req.params.id,
      role: "student",
      isApproved: false
    });

    if (!student) {
      return res.status(404).json({
        message: "Pending student request not found"
      });
    }

    res.status(200).json({
      message: "Student request rejected"
    });

  } catch (error) {
    console.error("Reject Student Error:", error);

    res.status(500).json({
      message: "Failed to reject student"
    });
  }
};


// ===============================
// EXPORT ALL FUNCTIONS
// ===============================
module.exports = {
  getPendingStaff,
  approveStaff,
  rejectStaff,

  getPendingStudents,
  approveStudent,
  rejectStudent
};
