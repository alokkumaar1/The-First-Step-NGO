import mongoose, { Schema, Document } from 'mongoose';

export interface IHelpRequest extends Document {
  type: 'poverty' | 'harassment';
  name?: string;
  city: string;
  problem: string;
  phone?: string;
  emergency: boolean;
  createdAt: Date;
}

const HelpRequestSchema: Schema = new Schema({
  type: {
    type: String,
    enum: ['poverty', 'harassment'],
    required: true,
  },
  name: {
    type: String,
    required: false,
  },
  city: {
    type: String,
    required: true,
  },
  problem: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: false,
  },
  emergency: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.HelpRequest || mongoose.model<IHelpRequest>('HelpRequest', HelpRequestSchema);


