const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');

const authRoute = require('./routes/auth');
const userRoute = require('./routes/user');
const doctorRoute = require('./routes/doctor');
const reviewRoute = require('./routes/review');
const appointmentRoute = require('./routes/appointment');
const notificationRoute = require('./routes/notification');
const chatRoute = require('./routes/chat');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // In production, restrict this
    methods: ['GET', 'POST']
  }
});

const port = process.env.PORT || 8000;

const corsOptions = {
    origin: true,
    credentials: true
}

// Global socket mapping
let users = {};

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('join', (userId) => {
    users[userId] = socket.id;
    console.log(`User ${userId} joined with socket ${socket.id}`);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
    // Clean up
    for (let userId in users) {
      if (users[userId] === socket.id) {
        delete users[userId];
        break;
      }
    }
  });
});

// Make io accessible in routes
app.set('io', io);
app.set('socketUsers', users);

// middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors(corsOptions));

app.get('/', (req, res) => {
    res.send('Api is working')
})

// database connection
mongoose.set('strictQuery', false)
const connectDB = async() => {
    try {
        console.log('Attempting to connect to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB database is connected');
    } catch (err) {
        console.error('DATABASE_CONNECTION_ERROR:', err.message);
    }
}

// Routes
app.use('/api/v1/auth', authRoute);
app.use('/api/v1/users', userRoute);
app.use('/api/v1/doctors', doctorRoute);
app.use('/api/v1/reviews', reviewRoute);
app.use('/api/v1/appointments', appointmentRoute);
app.use('/api/v1/notifications', notificationRoute);
app.use('/api/v1/chat', chatRoute);

server.listen(port, () => {
    console.log('Server is running on port ' + port);
    connectDB();
})
