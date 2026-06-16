import { Schema, model, Document, Types } from 'mongoose';

export interface ICV extends Document {
  candidateId: Types.ObjectId;
  fileName: string;
  fileUrl: string;
  rawText: string;
  parsedData: {
    skills: string[];
    experienceSummary: string;
    educationSummary: string;
    languages: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

const CVSchema = new Schema<ICV>(
  {
    candidateId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    rawText: {
      type: String,
      default: '',
    },
    parsedData: {
      skills: [{ type: String }],
      experienceSummary: { type: String, default: '' },
      educationSummary: { type: String, default: '' },
      languages: [{ type: String }],
    },
  },
  {
    timestamps: true,
  }
);

export default model<ICV>('CV', CVSchema);
