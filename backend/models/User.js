import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin', 'artisan', 'buyer', 'supplier'], required: true },
    business: { type: String, trim: true },
    category: { type: String, trim: true },
    cluster: { type: String, trim: true },
    city: { type: String, trim: true },
    address: { type: String, trim: true },
    language: { type: String, default: 'en' },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
