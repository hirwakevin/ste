// Express server — connects to MongoDB and mounts API routes with auth middleware
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const employeeRoutes = require('./routes/employees');
const departmentRoutes = require('./routes/departments');
const salaryRoutes = require('./routes/salary');
const reportRoutes = require('./routes/reports');
const auth = require('./middleware/auth');
const User = require('./models/User');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173'  // Vite dev server
}));
app.use(express.json());

// Public auth routes (login/logout/register), all others require JWT
app.use('/api/auth', authRoutes);
app.use('/api/employees', auth, employeeRoutes);
app.use('/api/departments', auth, departmentRoutes);
app.use('/api/salary', auth, salaryRoutes);
app.use('/api/reports', auth, reportRoutes);

const PORT = process.env.PORT || 5000;

// Seed default admin user if not exists
const seedAdmin = async () => {
  const existing = await User.findOne({ username: 'admin' });
  if (!existing) {
    await User.create({ username: 'admin', password: 'admin123' });
    console.log('Default admin user created (admin / admin123)');
  }
};

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB - EPMS database');
    await seedAdmin();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
