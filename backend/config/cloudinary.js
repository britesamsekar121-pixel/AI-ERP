import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadProductImage(filePath) {
  return cloudinary.uploader.upload(filePath, {
    folder: 'rural-erp/products',
    transformation: [{ width: 800, height: 800, crop: 'limit' }],
  });
}

export default cloudinary;
