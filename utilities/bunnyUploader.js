// const path = require("path");
// const mime = require("mime-types");
// const busboy = require("busboy");
// const axios = require("axios");

// exports.uploadImages = (req) => {
//   return new Promise((resolve, reject) => {
//     try {
//       const uploadedUrls = [];
//       const bb = busboy({ headers: req.headers });
//       const uploadPromises = [];
//       const fields = {}; // ✅ store examId, questionNo etc.

//       bb.on("field", (fieldname, val) => {
//         fields[fieldname] = val;
//       });

//       bb.on("file", (fieldname, file, info) => {
//         const { filename, mimeType } = info;
//         const ext = path.extname(filename);
//         const uniqueName = `${Date.now()}-${Math.random()
//           .toString(36)
//           .slice(2)}${ext}`;

//         const storageUrl = `${process.env.BUNNY_URL}/${process.env.BUNNY_STUDENT_SCRIPT_STORAGE}/${process.env.BUNNY_STUDENT_SCRIPT_DIRECTORY}/${uniqueName}`;
//         const chunks = [];

//         file.on("data", (chunk) => chunks.push(chunk));

//         file.on("end", () => {
//           const buffer = Buffer.concat(chunks);

//           const uploadPromise = axios
//             .put(storageUrl, buffer, {
//               headers: {
//                 AccessKey: process.env.BUNNY_ADMIN_ACCESS_KEY,
//                 "Content-Type": mimeType || "application/octet-stream",
//               },
//             })
//             .then(() => {
//               const cdnUrl = `${process.env.BUNNY_PRE_URL}/${process.env.BUNNY_STUDENT_SCRIPT_DIRECTORY}/${uniqueName}`;
//               uploadedUrls.push(cdnUrl);
//             })
//             .catch((err) => {
//               console.error("Error response data:", err.response?.data);
//               console.error("Error response status:", err.response?.status);
//               console.error("Error message:", err.message);
//               throw err;
//             });

//           uploadPromises.push(uploadPromise);
//         });
//       });

//       bb.on("close", async () => {
//         try {
//           await Promise.all(uploadPromises);
//           resolve({ urls: uploadedUrls, fields });
//         } catch (err) {
//           reject(new Error("One or more uploads failed"));
//         }
//       });

//       req.pipe(bb);
//     } catch (err) {
//       reject(err);
//     }
//   });
// };
