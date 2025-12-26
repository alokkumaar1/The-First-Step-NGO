import mongoose, { Schema, Document } from 'mongoose';

export interface IReport extends Document {
  name?: string;
  city: string;
  message: string;
  phone?: string;
  anonymous: boolean;
  createdAt: Date;
}

const ReportSchema: Schema = new Schema({
  name: {
    type: String,
    required: false,
  },
  city: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: false,
  },
  anonymous: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Report || mongoose.model<IReport>('Report', ReportSchema);


