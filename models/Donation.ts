import mongoose, { Schema, Document } from 'mongoose';

export interface IDonation extends Document {
  name?: string;
  amount: number;
  method: 'QR' | 'Card';
  createdAt: Date;
}

const DonationSchema: Schema = new Schema({
  name: {
    type: String,
    required: false,
  },
  amount: {
    type: Number,
    required: true,
  },
  method: {
    type: String,
    enum: ['QR', 'Card'],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Donation || mongoose.model<IDonation>('Donation', DonationSchema);


