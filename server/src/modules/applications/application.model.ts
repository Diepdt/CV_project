import { Schema, model, Document, Types } from 'mongoose';

export interface IApplication extends Document {
  jobId: Types.ObjectId;
  candidateId: Types.ObjectId;
  resumeUrl: string;
  coverLetter?: string;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected' | 'interview_scheduled' | 'hired';
  matchScore?: number;
  aiAnalysis?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema = new Schema<IApplication>(
  {
    jobId: {
      type: Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
    },
    candidateId: {
      type: Schema.Types.ObjectId,
      ref: 'User', // Reference to candidate user account
      required: true,
    },
    resumeUrl: {
      type: String,
      required: [true, 'Vui lòng cung cấp link CV ứng tuyển'],
    },
    coverLetter: {
      type: String,
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'shortlisted', 'rejected', 'interview_scheduled', 'hired'],
      default: 'pending',
    },
    matchScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    aiAnalysis: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate applications by same candidate to same job
ApplicationSchema.index({ jobId: 1, candidateId: 1 }, { unique: true });

export default model<IApplication>('Application', ApplicationSchema);
