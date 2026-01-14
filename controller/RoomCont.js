const Room = require('../model/RoomsModel');
const Policy = require('../model/PoliciesModel');

exports.createRoom = async (req, res) => {
  try {
    const { roomName, location, capacity, equipment, policyId } = req.body;

    const existing = await Room.findOne({ roomName });
    if (existing) {
      return res.status(400).json({ message: 'Room name already exists' });
    }

    const newRoom = await Room.create({
      roomName,
      location,
      capacity,
      equipment,
      policyId
    });

    res.status(201).json({
      message: 'Room created successfully',
      room: newRoom
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find().sort({ roomName: 1 }).populate('policyId', 'title description'); ;
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedRoom = await Room.findByIdAndDelete(id);
    if (!deletedRoom) return res.status(404).json({ message: 'Room not found' });
    res.json({ message: 'Room deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getListroom = async (req, res) => {
    try {
      const rooms = await Room.find().sort({ roomName: 1 }).populate('policyId', 'title description'); ;
      res.render('rooms/list', {
        layout: "layouts/main",
        rooms });
    } catch (err) {
      console.error('Error loading rooms list', err);
      res.status(500).send('Error loading rooms');
    }
};

exports.getEditroom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    const policies = await Policy.find();
    if (!room) return res.status(404).send("ไม่พบข้อมูลห้อง");
    res.render("rooms/edit_room", {layout: "layouts/admin_layout", room, policies });
  } catch (err) {
    res.status(500).send("เกิดข้อผิดพลาด");
  }
};

exports.saveEditroom = async (req, res) => {
    try {
    const { id } = req.params;
    const updatedRoom = await Room.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedRoom) return res.status(404).json({ message: "Room not found" });
    res.redirect("/admin/rooms"); 
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.bookingApproved = async (req, res) => {
    try {
      const room = await Room.findById(req.params.id).populate('policyId', 'title description');
      if (!room) return res.redirect('/room/list');
      const bookings = await require('../model/BookingsModel').find({
        roomId: room._id,
        status: { $in: ['Pending', 'Approved'] },
        endDate: { $gt: new Date() }
      }).sort({ startDate: 1 });
      res.render('booking/create', { 
        layout: "layouts/main",
        room, bookings });
    } catch (err) {
      console.error('Error loading booking form', err);
      res.redirect('/room/list');
    }
};

exports.bookingCreate = async (req, res) => {
    try {
      const room = await Room.findById(req.params.id).populate('policyId', 'title description');
      if (!room) return res.redirect('/room/list');
      res.render('booking/create', {
         layout: false,
          room });
    } catch (err) {
      console.error('Error loading booking form (alias):', err);
      res.redirect('/room/list');
    }
};



