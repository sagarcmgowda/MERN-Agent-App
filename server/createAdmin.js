const mongoose = require('mongoose');
// We no longer need to require bcrypt here, as the User model handles the hash.
const dotenv = require('dotenv');
const User = require('./models/User'); // Path to your User model

dotenv.config({ path: './.env' });

const createAdminUser = async () => {
  // Use the plain text password here
  const ADMIN_EMAIL = 'sagarcmgowda3111@gmail.com';
  const ADMIN_PASSWORD = 'Sagar@123'; 

  try {
    // 1. Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected.');

    // 2. Check if an admin user already exists
    const adminExists = await User.findOne({ email: ADMIN_EMAIL });
    if (adminExists) {
      console.log('Admin user already exists. If login fails, please delete the record from MongoDB Compass and run this script again.');
      mongoose.disconnect();
      return;
    }

    // 3. Create the new user object using the plain text password
    const adminUser = new User({
      name: 'Admin User',
      email: ADMIN_EMAIL,
      mobileNumber: '9483476139',
      password: ADMIN_PASSWORD, // Mongoose pre-save hook will hash this!
      role: 'admin',
    });

    // 4. Save the user (hashing occurs here)
    await adminUser.save();
    console.log(`Admin user created successfully! Email: ${ADMIN_EMAIL}, Password: ${ADMIN_PASSWORD}`);
    mongoose.disconnect();
  } catch (err) {
    console.error('Error creating admin user:', err.message);
  }
};

createAdminUser();
