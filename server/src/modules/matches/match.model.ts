import { Schema, model, Document, Types } from 'mongoose';

export interface IMatch extends Document {
  candidateId: Types.ObjectId;
  jobId: Types.ObjectId;
  totalScore: number;
  subScores: {
    skillMatch: number;
    experienceMatch: number;
    educationMatch: number;
    roleMatch: number;
  };
  matchedSkills: string[];
  missingSkills: string[];
  strengths: string[];
  weaknesses: string[];
  recommendation: string;
  createdAt: Date;
  updatedAt: Date;
}

const MatchSchema = new Schema<IMatch>({
  candidateId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
  totalScore: { type: Number, required: true },
  subScores: {
    skillMatch: { type: Number, default: 0 },
    experienceMatch: { type: Number, default: 0 },
    educationMatch: { type: Number, default: 0 },
    roleMatch: { type: Number, default: 0 }
  },
  matchedSkills: [{ type: String }],
  missingSkills: [{ type: String }],
  strengths: [{ type: String }],
  weaknesses: [{ type: String }],
  recommendation: { type: String, required: true }
}, {
  timestamps: true
});

MatchSchema.index({ candidateId: 1, jobId: 1 }, { unique: true });

export default model<IMatch>('Match', MatchSchema);
