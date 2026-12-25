import { v2 as cloudinary } from "cloudinary";
import "dotenv/config";

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

export const uploadImage = (buffer) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        { folder: "onepick/products", resource_type: "image" },
        (err, result) => (err ? reject(err) : resolve(result)),
      )
      .end(buffer);
  });

export const deleteImage = (publicId) => cloudinary.uploader.destroy(publicId);
