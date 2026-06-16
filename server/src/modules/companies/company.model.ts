import { Schema, model, Document } from 'mongoose';

export interface ICompany extends Document {
  name: string;
  logo?: string;
  website?: string;
  description?: string;
  industry?: string;
  location?: string;
  scale?: string; // e.g. "50-100 nhân viên"
  createdAt: Date;
  updatedAt: Date;
}

const CompanySchema = new Schema<ICompany>(
  {
    name: {
      type: String,
      required: [true, 'Vui lòng cung cấp tên công ty'],
      trim: true,
      unique: true,
    },
    logo: { type: String },
    website: { type: String, trim: true },
    description: { type: String },
    industry: { type: String, trim: true },
    location: { type: String, trim: true },
    scale: { type: String, trim: true },
  },
  {
    timestamps: true,
  }
);

export default model<ICompany>('Company', CompanySchema);
