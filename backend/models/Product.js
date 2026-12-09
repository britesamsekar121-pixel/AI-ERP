import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Pottery', 'Furniture', 'Handicrafts', 'Textiles', 'Home Decor', 'Other Products'],
      required: true,
    },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    description: { type: String, required: true },
    image: { type: String },
    cloudinaryPublicId: { type: String },
    artisanId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    artisanName: { type: String, required: true },
    cluster: { type: String },
    rating: { type: Number, default: 4.5 },
    reviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
