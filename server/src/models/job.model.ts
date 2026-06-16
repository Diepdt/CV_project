import { Schema, model, Document, Types } from 'mongoose';

export interface IJob extends Document {
  recruiterId: Types.ObjectId;
  title: string;
  description: string;
  requirements: string[];
  skillsRequired: string[];
  location: string;
  salaryRange?: {
    min?: number;
    max?: number;
    currency?: string;
  };
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const JobSchema = new Schema<IJob>(
  {
    recruiterId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide job title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide job description'],
    },
    requirements: [{ type: String }],
    skillsRequired: [{ type: String }],
    location: {
      type: String,
      required: true,
    },
    salaryRange: {
      min: Number,
      max: Number,
      currency: { type: String, default: 'VND' },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default model<IJob>('Job', JobSchema);
