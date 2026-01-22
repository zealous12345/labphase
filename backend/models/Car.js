import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  price: { type: Number, required: true },
  images: [{ type: String }],
  description: { type: String },
  category: { type: String },
}, { timestamps: true });

export default mongoose.model('Car', carSchema);