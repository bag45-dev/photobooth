import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'user' }, // user, admin
  tier: { type: String, default: 'Free' }, // Free, Silver, Gold
  usageCount: { type: Number, default: 0 },
  history: [{ type: String }] // Array URL/Base64 foto yang pernah diambil
}, { timestamps: true });

export default mongoose.model('User', userSchema);