
const express = require("express");
const router = express.Router();

const {
  getPendingStaff,
  approveStaff,
  rejectStaff,
  getPendingStudents,
  approveStudent,
  rejectStudent
} = require("../controllers/adminController");

const {
  protect,
  authorize
} = require("../middleware/authMiddleware");

// Only logged-in admin can access these routes
router.use(protect);
router.use(authorize("admin"));


// ===============================
// STAFF APPROVAL ROUTES
// ===============================
router.get("/staff/pending", getPendingStaff);
router.patch("/staff/:id/approve", approveStaff);
router.patch("/staff/:id/reject", rejectStaff);


// ===============================
// STUDENT APPROVAL ROUTES
// ===============================
router.get("/students/pending", getPendingStudents);
router.patch("/students/:id/approve", approveStudent);
router.patch("/students/:id/reject", rejectStudent);

module.exports = router;
