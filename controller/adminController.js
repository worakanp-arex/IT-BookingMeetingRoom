const User = require("../model/UsersModel");
const Room = require("../model/RoomsModel");
const Booking = require("../model/BookingsModel");
const Policy = require("../model/PoliciesModel");

exports.getUser = async (req, res) => {
  try {
    res.render("admin/users", {
      layout: "layouts/admin_layout",
    });
  } catch (err) {
    console.error("Error rendering admin users", err);
    res.redirect("/admin");
  }
};

exports.editRolUser = async (req, res) => {
  try {
    const { role } = req.body;
    await User.findByIdAndUpdate(req.params.id, { role });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
};

exports.toggleRolUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ ok: false });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ ok: true, isActive: user.isActive });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
};

exports.roomAmin = async (req, res) => {
  try {
    res.render("admin/rooms", {
      layout: "layouts/admin_layout",
    });
  } catch (err) {
    console.error("Error rendering admin rooms", err);
    res.redirect("/admin");
  }
};

exports.dashboardAmin = async (req, res) => {
  try {
    const usersCount = await User.countDocuments();
    const roomsCount = await Room.countDocuments();
    const bookingsCount = await Booking.countDocuments();
    const policiesCount = await Policy.countDocuments();

    const pendingBookingsCount = await Booking.countDocuments({
      status: "Pending",
    });

    res.render("admin/dashboard", {
      layout: "layouts/admin_layout",
      user: req.user,
      usersCount,
      roomsCount,
      bookingsCount,
      policiesCount,
      pendingBookingsCount,
    });
  } catch (err) {
    console.error(err);
    res.render("admin/dashboard", {
      layout: "layouts/admin_layout",
      error: "เกิดข้อผิดพลาดในการโหลดข้อมูล",
    });
  }
};
