var express = require("express");
var router = express.Router();
const { verifyToken } = require("../middleware/authMiddleware");

const {
  createRoom,
  getAllRooms,
  getListroom,
  deleteRoom,
  getEditroom,
  saveEditroom,
  bookingApproved,
  bookingCreate,
} = require("../controller/RoomCont");

router.get("/list", getListroom);

router.get("/book/:id",verifyToken, bookingApproved);
router.get("/booking/create/:id",verifyToken, bookingCreate);

router.post("/", createRoom);
router.get("/", getAllRooms);

router.get("/edit/:id", getEditroom);
router.put("/:id", saveEditroom);

router.delete("/:id", deleteRoom);

module.exports = router;
