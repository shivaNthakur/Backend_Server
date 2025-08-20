// // src/middlewares/multer.middleware.js

// import multer from "multer"
// import path from "path"
// import { fileURLToPath } from "url"
// import { dirname } from "path"

// // ✅ For ES module support (instead of __dirname)
// const __filename = fileURLToPath(import.meta.url)
// const __dirname = dirname(__filename)

// // ✅ Correctly resolve to public/temp (outside src)
// const uploadPath = path.resolve(__dirname, "../../public/temp")

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, uploadPath)  // ✅ now points to actual public/temp
//   },
//   filename: function (req, file, cb) {
//     const ext = path.extname(file.originalname)
//     const name = path.basename(file.originalname, ext).replace(/\s+/g, "_")
//     cb(null, `${name}-${Date.now()}${ext}`)
//   }
// })

// export const upload = multer({ storage })









import dotenv from "dotenv"
dotenv.config()







// multer.middleware.js
import multer from "multer";
import path from "path";
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get __dirname equivalent in ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ✅ Correct full path
const tempUploadDir = path.resolve(__dirname, "../public/temp");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, tempUploadDir); // ✅ use resolved absolute path
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext).replace(/\s+/g, "_");
    cb(null, `${name}-${Date.now()}${ext}`);
  }
});

//console.log("Upload path is: ", uploadPath)

export const upload = multer({ storage });





















// // inn this coverimage is not getting uploaded
// import multer from "multer";


// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, '../03_Explorer-vidtube/public/temp')
//   },
//   filename: function (req, file, cb) {
//     // ToDo create own filename
//     // const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
//     cb(null, file.originalname)
//   }
// })

// export const upload = multer({
//      storage,
//      })
 












// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, '/tmp/my-uploads')
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
//     cb(null, file.fieldname + '-' + uniqueSuffix)
//   }
// })

// const upload = multer({ storage: storage })