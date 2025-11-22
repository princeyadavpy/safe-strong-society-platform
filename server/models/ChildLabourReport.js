import mongoose from 'mongoose';

const childLabourReportSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: 'Anonymous',
    },
    email: {
      type: String,
      default: '',
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
  },
  {
    timestamps: true,
  }
);

const ChildLabourReport = mongoose.model('ChildLabourReport', childLabourReportSchema);

export default ChildLabourReport;



