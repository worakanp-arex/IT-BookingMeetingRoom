const Booking = require('../model/BookingsModel');
const Room = require('../model/RoomsModel');
const Policy = require('../model/PoliciesModel');
const toDate = (v) => v ? new Date(v) : null;

exports.getAllBookings = async (req, res) => {
  try {
    let bookings = await Booking.find()
      .populate("userId", "name")
      .populate("roomId", "roomName")
      .sort({ startDate: 1 });

    bookings = bookings.sort((a, b) => {
      const order = { Pending: 1, Approved: 2, Rejected: 3 };
      return order[a.status] - order[b.status];
    });

    res.render("admin/bookings", {        
      layout: "layouts/admin_layout",
 bookings });
  } catch (err) {
    res.status(500).send("เกิดข้อผิดพลาดในการโหลดข้อมูลการจอง");
  }
};


exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.params.userId;
    const bookings = await Booking.find({ userId })
      .populate('roomId', 'roomName location capacity')
      .sort({ startDate: 1 });

    res.render('user/mybookings', { 
     layout: "layouts/main",
      bookings });
  } catch (err) {
    res.status(500).send('Error fetching user bookings');
  }
};

exports.createBooking = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const { roomId, title, startDate, endDate, participants } = req.body;

    if (!userId) return res.status(401).send('Unauthorized');

//    const policies = await Policy.find();
//    const advancePolicy = policies.find(p => p.title.includes('ล่วงหน้า'));

    const start = toDate(startDate);
    const end = toDate(endDate);

    if (!start || !end || end <= start) {
      return res.status(400).send('เวลาสิ้นสุดต้องมากกว่าเวลาเริ่มต้น');
    }

    const minLeadMs = 24 * 60 * 60 * 1000; 
    const now = new Date();
    if ((start - now) < minLeadMs) {
      return res.status(400).send('ต้องจองล่วงหน้าอย่างน้อย 1 วัน');
    }

    const getHourValue = (d) => {
      const h = d.getHours();
      const m = d.getMinutes();
      return (h === 0) ? 24 + m / 60 : h + m / 60;
    };
    const startHour = getHourValue(start);
    const endHour = getHourValue(end);
    if (startHour < 8 || endHour > 24) {
      return res.status(400).send('การจองต้องอยู่ในช่วงเวลา 08:00 - 00:00');
    }

    const overlap = await Booking.findOne({
      roomId,
      status: { $in: ['Pending', 'Approved'] },
      $or: [
        { startDate: { $lt: end }, endDate: { $gt: start } }
      ]
    });
    if (overlap) {
      return res.status(400).send('ช่วงเวลานี้ถูกจองแล้ว');
    }

    await Booking.create({ roomId, userId, title, startDate: start, endDate: end, participants });

    if (req.user?.id) return res.redirect('/booking/user/me');
    return res.redirect('/auth/login');
  } catch (err) {
    console.error('createBooking error', err);
    res.status(500).send('Error creating booking');
  }
};


exports.getMyBookings = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.redirect('/auth/login');
    const bookings = await Booking.find({ userId })
      .populate('roomId', 'roomName location capacity')
      .sort({ startDate: 1 });
    res.render('user/mybookings', {
       layout: "layouts/main", bookings });
  } catch (err) {
    console.error('getMyBookings error', err);
    res.status(500).send('Error fetching user bookings');
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    await Booking.findByIdAndUpdate(req.params.id, {
      status,
      adminNotes,
      approverId: req.user?._id || null
    });
    res.redirect('/admin/bookings');
  } catch (err) {
    res.status(500).send('Error updating booking status');
  }
};

exports.deleteBooking = async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    const redirectTo = req.get('Referer') || (req.user.role === 'admin' ? '/admin/bookings' : '/user/mybookings');
    res.redirect(redirectTo);
  } catch (err) {
    res.status(500).send('Error deleting booking');
  }
};