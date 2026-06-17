import { Schema, model, Document, Types } from 'mongoose';

export interface IJob extends Document {
  recruiterId: Types.ObjectId;
  companyId?: Types.ObjectId;
  title: string;
  description: string;
  requiredSkills: string[];
  preferredSkills?: string[];
  experienceLevel?: string;
  location: string;
  salaryRange?: {
    min?: number;
    max?: number;
    currency?: string;
  };
  employmentType?: string;
  status: 'draft' | 'published' | 'closed';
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
    companyId: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
    },
    title: {
      type: String,
      required: [true, 'Vui lòng cung cấp tiêu đề công việc'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Vui lòng cung cấp mô tả công việc'],
    },
    requiredSkills: [{ type: String }],
    preferredSkills: [{ type: String }],
    experienceLevel: { type: String, trim: true },
    location: {
      type: String,
      required: [true, 'Vui lòng cung cấp địa điểm làm việc'],
      trim: true,
    },
    salaryRange: {
      min: Number,
      max: Number,
      currency: { type: String, default: 'VND' },
    },
    employmentType: { type: String, trim: true },
    status: {
      type: String,
      enum: ['draft', 'published', 'closed'],
      default: 'published',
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
