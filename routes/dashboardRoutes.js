const express = require("express");
const router = express.Router();
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");
const User = require("../model/UsersModel");
const Room = require("../model/RoomsModel");
const Booking = require("../model/BookingsModel");
const Policy = require("../model/PoliciesModel");

const getUserDetails = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.redirect("/auth/login");
    }
    req.userDetails = {
      ...req.user,
      name: user.name,
      faculty: user.faculty,
      isActive: user.isActive,
    };
    next();
  } catch (err) {
    console.error("Error fetching user details:", err);
    return res.redirect("/auth/login");
  }
};

router.get("/user/dashboard", verifyToken, getUserDetails, async (req, res) => {
  try {
    let bookings = [];
    try {
      bookings = await Booking.find({ userId: req.user.id })
        .populate("roomId", "roomName location")
        .sort({ startDate: 1 })
        .limit(5);
    } catch (fetchErr) {
      console.error("Error fetching user bookings for dashboard:", fetchErr);
      bookings = [];
    }

    res.render("user/user_dashboard", {
      layout: "layouts/main",
      user: req.userDetails,
      bookings,
      currentPage: "dashboard",
    });
  } catch (err) {
    console.error("Error rendering user dashboard:", err);
    res.render("user/user_dashboard", {
      layout: "layouts/main",
      user: req.userDetails,
      bookings: [],
      currentPage: "dashboard",
    });
  }
});

router.get(
  "/admin/dashboard",
  verifyToken,
  verifyAdmin,
  getUserDetails,
  async (req, res) => {
    try {
      const usersCount = await User.countDocuments();

      let roomsCount = 0;
      let bookingsCount = 0;
      let policiesCount = 0;

      try {
        [roomsCount, bookingsCount, policiesCount] = await Promise.all([
          Room.countDocuments(),
          Booking.countDocuments(),
          Policy.countDocuments(),
        ]);
      } catch (countError) {
        console.error("Error counting some collections:", countError);
      }

      res.render("admin/admin_dashboard", {
        layout: "layouts/admin_layout",
        user: req.userDetails,
        currentPage: "dashboard",
        usersCount,
        roomsCount,
        bookingsCount,
        policiesCount,
      });
    } catch (err) {
      console.error("Error fetching dashboard counts:", err);
      res.render("admin/admin_dashboard", {
        layout: "layouts/admin_layout",
        user: req.userDetails,
        currentPage: "dashboard",
        usersCount: 0,
        roomsCount: 0,
        bookingsCount: 0,
        policiesCount: 0,
        error: "ไม่สามารถโหลดข้อมูลจำนวนรายการได้",
      });
    }
  }
);

module.exports = router;
