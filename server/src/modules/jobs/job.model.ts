import { Schema, model, Document, Types } from 'mongoose';

export interface IJob extends Document {
  recruiterId: Types.ObjectId;
  companyId?: Types.ObjectId;
  title: string;
  description: string;
  requirements: string[];
  skillsRequired: string[];
  location: string;
  salaryMin?: number;
  salaryMax?: number;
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
    requirements: [{ type: String }],
    skillsRequired: [{ type: String }],
    location: {
      type: String,
      required: [true, 'Vui lòng cung cấp địa điểm làm việc'],
      trim: true,
    },
    salaryMin: { type: Number },
    salaryMax: { type: Number },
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
