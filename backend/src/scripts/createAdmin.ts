import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import readline from 'readline';
import User from '../models/User';
import config from '../config/env';

const rl = readline.createInterface({
  input: process.stdin as any,
  output: process.stdout as any
});

const createAdmin = async () => {
  try {
    await mongoose.connect(config.mongoUri);
    console.log(`Connected to MongoDB (${config.mongoUri})`);

    rl.question('Enter admin email: ', async (email) => {
      rl.question('Enter admin password: ', async (password) => {
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const admin = new User({
          email,
          password: hashedPassword,
          role: 'admin'
        });

        await admin.save();
        console.log(`Admin user ${email} created successfully.`);
        
        await mongoose.disconnect();
        rl.close();
        process.exit(0);
      });
    });
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

createAdmin();
