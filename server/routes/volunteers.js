import express from 'express';
import Volunteer from '../models/Volunteer.js';

const router = express.Router();

// POST /api/volunteers - Register a new volunteer
router.post('/', async (req, res) => {
  try {
    const { name, age, email, city, interestArea, message } = req.body;

    if (!name || !age || !email || !city || !interestArea) {
      return res.status(400).json({
        success: false,
        error: 'Name, age, email, city, and interest area are required',
      });
    }

    const volunteer = new Volunteer({
      name,
      age,
      email,
      city,
      interestArea,
      message: message || '',
    });

    await volunteer.save();

    res.status(201).json({
      success: true,
      data: volunteer,
      message: 'Volunteer registration successful',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to register volunteer',
    });
  }
});

// GET /api/volunteers - Get all volunteers
router.get('/', async (req, res) => {
  try {
    const volunteers = await Volunteer.find()
      .sort({ createdAt: -1 })
      .select('-__v -email');

    res.json({
      success: true,
      data: volunteers,
      count: volunteers.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch volunteers',
    });
  }
});

export default router;



