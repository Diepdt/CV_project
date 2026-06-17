import { Schema, model, Document, Types } from 'mongoose';

export interface IAILog extends Document {
  userId?: Types.ObjectId;
  action: string;
  prompt: string;
  response: string;
  aiModel: string;
  durationMs: number;
  createdAt: Date;
}

const AILogSchema = new Schema<IAILog>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    action: { type: String, required: true },
    prompt: { type: String, required: true },
    response: { type: String, required: true },
    aiModel: { type: String, required: true },
    durationMs: { type: Number, required: true },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

export default model<IAILog>('AILog', AILogSchema);
