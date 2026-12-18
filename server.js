const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

connectDB();


app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.send("Hotel Room Booking API is running");
});


app.use("/api/rooms", require("./routes/roomRoutes"));


const PORT = process.env.PORT || 5000;
const errorMiddleware = require("./middleware/errorMiddleware");

app.use(errorMiddleware);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});