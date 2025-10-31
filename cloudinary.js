// cloudinary.js
import { v2 as cloudinary } from "cloudinary";

// Configure with your Cloudinary credentials
cloudinary.config({
  cloud_name: "dvtvm18kc",
  api_key: "128776557247246",
  api_secret: "opAnhxT8QeEp6hxADCPWQt6RqZY",
});


async function uploadImage() {
  try {
    const result = await cloudinary.uploader.upload("./biology/2001/question7.jpg", {
      folder: "resources/biology", // optional: folder name in Cloudinary
    });
    result ? result.secure_url : null;
    console.log("Upload Success:", result.secure_url);
  } catch (error) {
    console.error("Upload Failed:", error);
  }
}

uploadImage()

export default {uploadImage};

// export default cloudinary;
