import { Schema, model, Document } from 'mongoose';

export interface ISkill extends Document {
  name: string;
  category: 'frontend' | 'backend' | 'devops' | 'mobile' | 'ai-ml' | 'data' | 'other';
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SkillSchema = new Schema<ISkill>(
  {
    name: {
      type: String,
      required: [true, 'Vui lòng cung cấp tên kỹ năng'],
      trim: true,
      unique: true,
    },
    category: {
      type: String,
      enum: ['frontend', 'backend', 'devops', 'mobile', 'ai-ml', 'data', 'other'],
      default: 'other',
    },
    description: { type: String },
  },
  {
    timestamps: true,
  }
);

export default model<ISkill>('Skill', SkillSchema);
