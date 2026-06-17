import { Schema, model, Document, Types } from 'mongoose';

export interface IInterview extends Document {
  applicationId: Types.ObjectId;
  interviewerId: Types.ObjectId;
  scheduledAt: Date;
  locationLink: string; // e.g. Google Meet link or offline address
  status: 'pending' | 'accepted' | 'rescheduled' | 'rejected' | 'completed';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const InterviewSchema = new Schema<IInterview>(
  {
    applicationId: {
      type: Schema.Types.ObjectId,
      ref: 'Application',
      required: true,
    },
    interviewerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    scheduledAt: {
      type: Date,
      required: [true, 'Vui lòng cung cấp thời gian phỏng vấn'],
    },
    locationLink: {
      type: String,
      required: [true, 'Vui lòng cung cấp link họp trực tuyến hoặc địa chỉ phỏng vấn'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rescheduled', 'rejected', 'completed'],
      default: 'pending'
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default model<IInterview>('Interview', InterviewSchema);
