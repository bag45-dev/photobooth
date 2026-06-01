import express from 'express';
import Feedback from '../models/Feedback.js';

const router = express.Router();

// Filter kata kasar sederhana
const badWords = ['anjing', 'bangsat', 'tolol', 'bodoh']; 

router.post('/', async (req, res) => {
  try {
    const { username, message } = req.body;
    
    // Logika Moderasi Otomatis
    let isApproved = true;
    const containsBadWord = badWords.some(word => message.toLowerCase().includes(word));
    if (containsBadWord) isApproved = false;

    const newFeedback = await Feedback.create({ username, message, approved: isApproved });
    res.status(201).json({ success: true, data: newFeedback });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const list = await Feedback.find({ approved: true }).sort({ createdAt: -1 });
    res.status(200).json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;