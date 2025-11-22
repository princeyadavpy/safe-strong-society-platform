import express from 'express';
import ChildLabourReport from '../models/ChildLabourReport.js';

const router = express.Router();

// POST /api/child-reports - Create a new child labour report
router.post('/', async (req, res) => {
  try {
    const { name, email, location, description } = req.body;

    if (!location || !description) {
      return res.status(400).json({
        success: false,
        error: 'Location and description are required',
      });
    }

    const report = new ChildLabourReport({
      name: name || 'Anonymous',
      email: email || '',
      location,
      description,
    });

    await report.save();

    res.status(201).json({
      success: true,
      data: report,
      message: 'Child labour report submitted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to submit report',
    });
  }
});

// GET /api/child-reports - Get all child labour reports
router.get('/', async (req, res) => {
  try {
    const reports = await ChildLabourReport.find()
      .sort({ createdAt: -1 })
      .select('-__v');

    res.json({
      success: true,
      data: reports,
      count: reports.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch reports',
    });
  }
});

export default router;



