require("dotenv").config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const app = express();
const port = 3001;
const cors = require('cors');
const morgan = require('morgan');

const indexRoute = require('./routes/index');
const usersRoutes = require('./routes/user');
const roomsRoutes = require('./routes/room');
const bookingsRoutes = require('./routes/bookings');
const policiesRoutes = require('./routes/policies');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/admin');
const dashboardRoutes = require("./routes/dashboardRoutes");
const expressLayouts = require("express-ejs-layouts");
const methodOverride = require('method-override');

const cookieParser = require("cookie-parser");
app.use(cookieParser());

app.use(morgan('dev'));

app.use(methodOverride('_method'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view'));
app.use(expressLayouts);

app.use(cors());
app.use(express.json()); 

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/', indexRoute);
app.use('/user', usersRoutes);
app.use('/room', roomsRoutes);
app.use('/booking', bookingsRoutes);
app.use('/policies', policiesRoutes);
app.use('/auth',authRoutes);
app.use('/admin',adminRoutes);
app.use('/', dashboardRoutes);

const mongoURI = 'mongodb://127.0.0.1:27017/IT-BookingMeetingRoom';
mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB: IT-BookingMeetingRoom'))
  .catch((err) => console.error('MongoDB connection error:', err));


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});