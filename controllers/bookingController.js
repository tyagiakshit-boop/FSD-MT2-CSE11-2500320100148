
const Booking = require("../models/Booking");
const Customer = require("../models/Customer");
const Room = require("../models/Room");

// Helper function to validate booking
const validateBooking = async (customerId, roomId, checkIn, checkOut, bookingId = null) => {

    if (!customerId || !roomId || !checkIn || !checkOut) {
        return {
            error: "Customer, room, check-in and check-out are required"
        };
    }

    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);

    if (isNaN(startDate) || isNaN(endDate)) {
        return {
            error: "Invalid booking dates"
        };
    }

    if (endDate <= startDate) {
        return {
            error: "Check-out must be after check-in"
        };
    }

    const customer = await Customer.findById(customerId);

    if (!customer) {
        return {
            error: "Customer not found"
        };
    }

    const room = await Room.findById(roomId);

    if (!room) {
        return {
            error: "Room not found"
        };
    }

    if (room.status !== "Available") {
        return {
            error: "Room is under maintenance"
        };
    }

    // Find bookings that overlap with requested dates
    const overlap = await Booking.findOne({
        room: roomId,
        status: "Confirmed",
        checkIn: { $lt: endDate },
        checkOut: { $gt: startDate },
        ...(bookingId ? { _id: { $ne: bookingId } } : {})
    });

    if (overlap) {
        return {
            error: "Room is already booked for these dates"
        };
    }

    const nights = Math.ceil(
        (endDate - startDate) / (1000 * 60 * 60 * 24)
    );

    return {
        customer,
        room,
        startDate,
        endDate,
        totalPrice: nights * room.pricePerNight
    };
};

// Create Booking
const createBooking = async (req, res, next) => {
    try {
        const { customer, room, checkIn, checkOut } = req.body;

        const result = await validateBooking(
            customer,
            room,
            checkIn,
            checkOut
        );

        if (result.error) {
            return res.status(400).json({
                message: result.error
            });
        }

        const booking = await Booking.create({
            customer,
            room,
            checkIn: result.startDate,
            checkOut: result.endDate,
            totalPrice: result.totalPrice
        });

        res.status(201).json(booking);
    } catch (error) {
        next(error);
    }
};

// Get All Bookings
const getBookings = async (req, res, next) => {
    try {
        const bookings = await Booking.find()
            .populate("customer", "name email phone")
            .populate("room", "roomNumber roomType pricePerNight");

        res.status(200).json(bookings);
    } catch (error) {
        next(error);
    }
};

// Get Booking By ID
const getBookingById = async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate("customer", "name email phone")
            .populate("room", "roomNumber roomType pricePerNight");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.status(200).json(booking);
    } catch (error) {
        next(error);
    }
};

// Update Booking
const updateBooking = async (req, res, next) => {
    try {
        const existingBooking = await Booking.findById(req.params.id);

        if (!existingBooking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        if (existingBooking.status === "Cancelled") {
            return res.status(400).json({
                message: "Cancelled booking cannot be updated"
            });
        }

        const customer = req.body.customer || existingBooking.customer;
        const room = req.body.room || existingBooking.room;
        const checkIn = req.body.checkIn || existingBooking.checkIn;
        const checkOut = req.body.checkOut || existingBooking.checkOut;

        const result = await validateBooking(
            customer,
            room,
            checkIn,
            checkOut,
            existingBooking._id
        );

        if (result.error) {
            return res.status(400).json({
                message: result.error
            });
        }

        existingBooking.customer = customer;
        existingBooking.room = room;
        existingBooking.checkIn = result.startDate;
        existingBooking.checkOut = result.endDate;
        existingBooking.totalPrice = result.totalPrice;

        const updatedBooking = await existingBooking.save();

        res.status(200).json(updatedBooking);
    } catch (error) {
        next(error);
    }
};

// Cancel Booking
const cancelBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        booking.status = "Cancelled";
        await booking.save();

        res.status(200).json({
            message: "Booking cancelled successfully",
            booking
        });
    } catch (error) {
        next(error);
    }
};

// Delete Booking Permanently
const deleteBooking = async (req, res, next) => {
    try {
        const booking = await Booking.findByIdAndDelete(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.status(200).json({
            message: "Booking deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createBooking,
    getBookings,
    getBookingById,
    updateBooking,
    cancelBooking,
    deleteBooking
};
