import { Schema, model, Document, Types } from 'mongoose';

export interface ICandidate extends Document {
  userId: Types.ObjectId;
  fullName?: string;
  headline?: string;
  location?: string;
  phone?: string;
  targetRole?: string;
  education?: Array<{
    school: string;
    degree: string;
    major: string;
    startYear: number;
    endYear?: number;
  }>;
  experience?: Array<{
    companyName: string;
    position: string;
    startDate: Date;
    endDate?: Date;
    description?: string;
  }>;
  projects?: Array<{
    projectName: string;
    role: string;
    startDate: Date;
    endDate?: Date;
    description?: string;
  }>;
  resumeUrl?: string;
  skills: string[];
  createdAt: Date;
  updatedAt: Date;
}

const CandidateSchema = new Schema<ICandidate>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    fullName: {
      type: String,
      trim: true,
    },
    headline: {
      type: String,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    targetRole: {
      type: String,
      trim: true,
    },
    education: [
      {
        school: { type: String, required: true },
        degree: { type: String, required: true },
        major: { type: String, required: true },
        startYear: { type: Number, required: true },
        endYear: { type: Number },
      },
    ],
    experience: [
      {
        companyName: { type: String, required: true },
        position: { type: String, required: true },
        startDate: { type: Date, required: true },
        endDate: { type: Date },
        description: { type: String },
      },
    ],
    projects: [
      {
        projectName: { type: String, required: true },
        role: { type: String, required: true },
        startDate: { type: Date, required: true },
        endDate: { type: Date },
        description: { type: String },
      },
    ],
    resumeUrl: {
      type: String,
    },
    skills: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

export default model<ICandidate>('Candidate', CandidateSchema);
