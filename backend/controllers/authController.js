
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

// Register Student or Staff
exports.register = async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      password,
      role,
      studentId,
      staffId,
      className,
      section,
      designation
    } = req.body;

    // Required fields validation
    if (!name || !email || !mobile || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    // Validate role
    if (!["student", "staff"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration role"
      });
    }

    // Password validation
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters"
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Check existing email
    const existingUser = await User.findOne({
      email: cleanEmail
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    // Student validation
    if (role === "student") {
      if (!studentId || !className || !section) {
        return res.status(400).json({
          success: false,
          message: "Student ID, class and section are required"
        });
      }

      const existingStudent = await User.findOne({
        studentId: studentId.trim(),
        role: "student"
      });

      if (existingStudent) {
        return res.status(409).json({
          success: false,
          message: "Student ID already registered"
        });
      }
    }

    // Staff validation
    if (role === "staff") {
      if (!staffId || !designation) {
        return res.status(400).json({
          success: false,
          message: "Staff ID and designation are required"
        });
      }

      const existingStaff = await User.findOne({
        staffId: staffId.trim(),
        role: "staff"
      });

      if (existingStaff) {
        return res.status(409).json({
          success: false,
          message: "Staff ID already registered"
        });
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      mobile: mobile.trim(),
      password: hashedPassword,
      role,

      studentId:
        role === "student" ? studentId.trim() : null,

      staffId:
        role === "staff" ? staffId.trim() : null,

      className:
        role === "student" ? className.trim() : null,

      section:
        role === "student" ? section.trim().toUpperCase() : null,

      designation:
        role === "staff" ? designation.trim() : null,

      // Students can log in directly.
      // Staff accounts need admin approval.
      isApproved: role === "student"
    });

    return res.status(201).json({
      success: true,
      message:
        role === "student"
          ? "Student registration successful! You can now log in."
          : "Staff registration successful! Waiting for admin approval."
    });

  } catch (error) {
    console.error("Registration Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error during registration"
    });
  }
};


// Login Student, Staff or Admin
exports.login = async (req, res) => {
  try {
    const { identifier, password, role } = req.body;

    if (!identifier || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Please enter login details"
      });
    }

    const cleanIdentifier = identifier.trim();

    if (!["student", "staff", "admin"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role"
      });
    }

    let query;

    if (role === "student") {
      query = {
        studentId: cleanIdentifier,
        role: "student"
      };
    } else if (role === "staff") {
      query = {
        role: "staff",
        $or: [
          { staffId: cleanIdentifier },
          { email: cleanIdentifier.toLowerCase() }
        ]
      };
    } else {
      query = {
        email: cleanIdentifier.toLowerCase(),
        role: "admin"
      };
    }

    const user = await User.findOne(query);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Account not found. Please check your login ID."
      });
    }

    // Check password
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password. Please try again."
      });
    }

    // Staff approval check
    if (role === "staff" && !user.isApproved) {
      return res.status(403).json({
        success: false,
        message: "Your account is waiting for admin approval"
      });
    }

    const token = generateToken(user);

    // Return complete user details
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role,

        studentId: user.studentId || "",
        className: user.className || "",
        section: user.section || "",

        staffId: user.staffId || "",
        designation: user.designation || ""
      }
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error during login"
    });
  }
};
