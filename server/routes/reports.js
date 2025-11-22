import express from 'express';
import Report from '../models/Report.js';

const router = express.Router();

// POST /api/reports - Create a new report
router.post('/', async (req, res) => {
  try {
    const { name, email, location, issueType, description } = req.body;

    if (!location || !issueType || !description) {
      return res.status(400).json({
        success: false,
        error: 'Location, issue type, and description are required',
      });
    }

    const report = new Report({
      name: name || 'Anonymous',
      email: email || '',
      location,
      issueType,
      description,
    });

    await report.save();

    res.status(201).json({
      success: true,
      data: report,
      message: 'Report submitted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to submit report',
    });
  }
});

// GET /api/reports - Get all reports
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const reports = await Report.find()
      .sort({ createdAt: -1 })
      .limit(limit)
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



