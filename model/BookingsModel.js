const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  title: { type: String },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  participants: { type: Number, default: 0 },
  status: { type: String, enum: ['Pending','Approved','Rejected','Completed'], default: 'Pending' },
//- approverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

  adminNotes: { type: String }
}, { timestamps: true });

bookingSchema.index({ roomId: 1, startDate: 1, endDate: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
