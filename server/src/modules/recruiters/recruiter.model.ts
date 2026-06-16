import { Schema, model, Document, Types } from 'mongoose';

export interface IRecruiter extends Document {
  userId: Types.ObjectId;
  phone?: string;
  companyId?: Types.ObjectId;
  jobTitle?: string;
  createdAt: Date;
  updatedAt: Date;
}

const RecruiterSchema = new Schema<IRecruiter>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    companyId: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
    },
    jobTitle: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export default model<IRecruiter>('Recruiter', RecruiterSchema);
