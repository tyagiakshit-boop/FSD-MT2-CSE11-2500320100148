const Room = require("../models/Room");

// CREATE ROOM
const createRoom = async (req, res) => {
    try {
        const room = await Room.create(req.body);

        res.status(201).json({
            message: "Room created successfully",
            room
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Room number already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

// GET ALL ROOMS
const getAllRooms = async (req, res) => {
    try {
        const rooms = await Room.find();

        res.status(200).json(rooms);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ROOM BY ID
const getRoomById = async (req, res) => {
    try {
        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json(room);

    } catch (error) {
        res.status(400).json({
            message: "Invalid room ID"
        });
    }
};

// UPDATE ROOM
const updateRoom = async (req, res) => {
    try {
        const room = await Room.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            message: "Room updated successfully",
            room
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// DELETE ROOM
const deleteRoom = async (req, res) => {
    try {
        const room = await Room.findByIdAndDelete(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: "Room not found"
            });
        }

        res.status(200).json({
            message: "Room deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid room ID"
        });
    }
};

module.exports = {
    createRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom
};