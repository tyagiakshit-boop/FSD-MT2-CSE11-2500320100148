# Hotel Room Booking Management System

A backend project developed using **Node.js, Express.js, and MongoDB Atlas** to manage hotel rooms, customers, and bookings through RESTful APIs.

## Technologies Used

- Node.js – JavaScript runtime environment
- Express.js – Backend framework for REST API development
- MongoDB Atlas – Cloud-based NoSQL database
- Mongoose – MongoDB object modeling
- dotenv – Environment variable management
- cors – Cross-Origin Resource Sharing
- Nodemon – Automatic server restart during development

## Project Structure

```text
backend/
├── config/
│   └── db.js
├── models/
│   ├── Room.js
│   ├── Customer.js
│   └── Booking.js
├── controllers/
│   ├── roomController.js
│   ├── customerController.js
│   └── bookingController.js
├── routes/
│   ├── roomRoutes.js
│   ├── customerRoutes.js
│   └── bookingRoutes.js
├── middleware/
│   └── errorMiddleware.js
├── server.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

## Features

### Room Management

- Create new hotel rooms
- Retrieve all rooms
- Retrieve a room by ID
- Update room details
- Delete rooms
- Validate room data
- Prevent duplicate room numbers

### Customer Management

- Customer data model
- Customer management API support planned

### Booking Management

- Booking data model
- Customer and room references
- Check-in and check-out details
- Booking status management
- Booking API support planned

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/tyagiakshit-boop/FSD-MT2-CSE11-2500320100148.git
```

### 2. Navigate to the Backend

```bash
cd FSD-MT2-CSE11-2500320100148/backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Replace the MongoDB URI with your actual MongoDB Atlas connection string.

### 5. Start the Development Server

```bash
npm run dev
```

The server will run at:

http://localhost:5000

## API Endpoints

### Room Management

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/rooms | Create a room |
| GET | /api/rooms | Retrieve all rooms |
| GET | /api/rooms/:id | Retrieve a room by ID |
| PUT | /api/rooms/:id | Update room details |
| DELETE | /api/rooms/:id | Delete a room |

## Sample Room Request

### POST /api/rooms

```json
{
  "roomNumber": "101
