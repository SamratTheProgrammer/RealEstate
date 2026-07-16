import mongoose from 'mongoose';

const agentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: false },
  avatar: { type: String, default: '' },
  phone: { type: String, default: '' },
  address: { type: String, default: '' },
  gender: { type: String, default: '' },
  bio: { type: String, default: '' },
  specialization: { type: String, default: 'Luxury Residential' },
  experience: { type: String, default: '0' },
  socialLinks: {
    linkedin: { type: String, default: '' },
    twitter: { type: String, default: '' }
  },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

export const Agent = mongoose.model('Agent', agentSchema);
