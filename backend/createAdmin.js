const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        // Check if admin already exists
        const adminExists = await User.findOne({ email: 'admin@edusmart.com' });

        if (adminExists) {
            console.log('Admin user already exists! You can login with:');
            console.log('Email: admin@edusmart.com');
            console.log('Password: adminpassword');
            process.exit(0);
        }

        const admin = await User.create({
            name: 'Super Admin',
            email: 'admin@edusmart.com',
            password: 'adminpassword', // It will be hashed by the User model's pre-save middleware
            role: 'admin'
        });

        if (admin) {
            console.log('Admin user successfully created! You can now login.');
            console.log('Email: admin@edusmart.com');
            console.log('Password: adminpassword');
        }

        process.exit(0);
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
