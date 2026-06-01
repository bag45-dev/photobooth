import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Mockup Payment Gateway (Simulasi Midtrans/Xendit)
router.post('/checkout', async (req, res) => {
  const { userId, planSelected } = req.body;
  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User tidak ditemukan" });

    // Simulasi Berhasil Bayar langsung ubah Tier
    user.tier = planSelected;
    await user.save();

    res.status(200).json({ 
      success: true, 
      message: `Pembayaran Berhasil! Akun Anda kini aktif sebagai member ${planSelected}.` 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;