import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  username: { type: String, default: 'Anonymous' },
  message: { type: String, required: true },
  approved: { type: Boolean, default: true } // Terfilter otomatis jika kasar
}, { timestamps: true });

export default mongoose.model('Feedback', feedbackSchema);