import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 180 },
    subject: { type: String, default: 'Portfolio Inquiry', trim: true, maxlength: 200 },
    inquiryType: {
      type: String,
      enum: ['Full-Time Role', 'Freelance Project', 'Collaboration', 'Other'],
      default: 'Full-Time Role',
    },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    status: { type: String, enum: ['new', 'read', 'replied'], default: 'new' },
  },
  { timestamps: true }
);

export const Message = mongoose.model('Message', messageSchema);
