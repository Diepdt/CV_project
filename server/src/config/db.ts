import mongoose from 'mongoose';
import { env } from './env';

/**
 * Connects to MongoDB database using Mongoose
 */
export const connectDB = async (): Promise<void> => {
  try {
    const connUri = env.MONGODB_URI;
    
    // Hide credentials in console log if present
    const maskedUri = connUri.replace(/:([^@]+)@/, ':****@');
    console.log(`Connecting to MongoDB at: ${maskedUri}`);
    
    await mongoose.connect(connUri);
    
    console.log('MongoDB Connected Successfully');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    // In local development, we might not have MongoDB running, so we won't crash the server, 
    // but we will warn the developer.
    console.warn('Backend is running, but database connection is unavailable.');
  }
};
