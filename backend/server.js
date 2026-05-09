const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const mqttClient = require('./utils/mqttClient');
const energyRoutes = require('./routes/energy');
const authRoutes = require('./routes/auth');
const errorHandler = require('./middleware/errorHandler');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/energy', energyRoutes);
app.use(errorHandler);

async function ensureAdminUser() {
  try {
    const existing = await User.findOne({ email: process.env.ADMIN_EMAIL });
    if (!existing) {
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
      await User.create({
        email: process.env.ADMIN_EMAIL,
        password: hashedPassword,
        role: 'admin'
      });
      console.log('Admin user seeded:', process.env.ADMIN_EMAIL);
    }
  } catch (error) {
    console.error('Failed to seed admin user:', error.message);
  }
}

async function startServer() {
  await connectDB();
  await ensureAdminUser();
  mqttClient.connect();
  app.listen(PORT, () => {
    console.log(`SMARTGRID backend running on http://localhost:${PORT}`);
  });
}

startServer();
