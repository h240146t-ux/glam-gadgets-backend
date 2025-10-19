const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const adminExists = await User.findOne({ email: 'admin@glamgadgets.com' });
    
    if (!adminExists) {
      const admin = await User.create({
        name: 'Admin User',
        email: 'admin@glamgadgets.com',
        password: 'admin123',
        isAdmin: true
      });
      
      console.log('Admin user created:', admin.email);
    } else {
      console.log('Admin user already exists');
    }
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error creating admin:', error);
  }
};

createAdmin();