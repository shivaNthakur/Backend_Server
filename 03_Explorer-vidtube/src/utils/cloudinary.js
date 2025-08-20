import { v2 as cloudinary } from "cloudinary"
import fs from "fs"
import dotenv from "dotenv"
dotenv.config()


// Configure cloudinary from environment variables
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
})

/**
 * Uploads a local file to Cloudinary.
 * @param {string} localFilePath - Full path to the local file (e.g. /temp/image.png)
 * @returns {object|null} Cloudinary response with url & public_id or null on failure
 */
const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) {
      console.error("No file path provided for upload.")
      return null
    }

    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto"
    })

    console.log("✅ File uploaded to Cloudinary:", response.url)

    fs.unlinkSync(localFilePath) // clean up temp file

    return response
  } catch (error) {
    console.error("❌ Cloudinary Upload Error:", error.message)

    // Only try to delete if file exists
    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath)
    }

    return null
  }
}


/**
 * Deletes a file from Cloudinary using its public_id
 * @param {string} publicId - Cloudinary public ID of the file
 * @returns {object|null}
 */
const deleteFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId)
    console.log("✅ File deleted from Cloudinary:", publicId)
    return result
  } catch (error) {
    console.error("❌ Error deleting from Cloudinary. Public ID:", publicId)
    return null
  }
}

export { uploadOnCloudinary, deleteFromCloudinary }














// import {v2 as cloudinary} from "cloudinary"
// import fs from "fs"





// cloudinary.config({ 
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
//   api_key: process.env.CLOUDINARY_API_KEY, 
//   api_secret: process.env.CLOUDINARY_API_SECRET 
// });


// const uploadOnCloudinary =  async (localFilePath) =>{
//     try {
//         if(!localFilePath) return null
//         // upload file on cloudinary
//         const response = await cloudinary.uploader.upload(localFilePath, {
//             resource_type: "auto"
//         })
//         // file has been uploaded successfull
//         console.log("file is uploaded on cloudinary ", response.url);
//         fs.unlinkSync(localFilePath)
//         return response;
//     } catch (error) {
//         fs.unlinkSync(localFilePath) // remove the locally saved temporary file as the upload operation got failed
//         return null;
//     }



//     }

//     const deleteFromCloudinary = async (publicId) => {
//         try{
//             const result = await cloudinary.uploader.destroy(publicId)
//         }
//         catch {
//             console.log("Error deleting from cloudinary. Public id ", publicId);
//             return null;
//         }
//     }

//     export {uploadOnCloudinary , deleteFromCloudinary}