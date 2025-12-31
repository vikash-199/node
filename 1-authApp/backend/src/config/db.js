import mongoose from 'mongoose';

// Connect MongoDB with proper error handling
export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Error:', error.message);
    process.exit(1); // Stop app if DB fails
  }
};
