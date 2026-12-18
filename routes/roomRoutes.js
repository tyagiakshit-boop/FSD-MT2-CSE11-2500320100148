const express = require("express");

const router = express.Router();

const {
    createRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom
} = require("../controllers/roomController");

// POST /api/rooms
router.post("/", createRoom);

// GET /api/rooms
router.get("/", getAllRooms);

// GET /api/rooms/:id
router.get("/:id", getRoomById);

// PUT /api/rooms/:id
router.put("/:id", updateRoom);

// DELETE /api/rooms/:id
router.delete("/:id", deleteRoom);

module.exports = router;