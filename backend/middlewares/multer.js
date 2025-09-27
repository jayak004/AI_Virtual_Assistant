// import multer from "multer";

// const storage = multer.diskStorage({
//     destination:(req,file,cb)=>{
//         cb(null,"./public")
//     },
//     filename:(req,file,cb)=>{
//         cb(null,file,originalname)
//     }
// })
// const upload = multer({storage})
// export default upload

import multer from "multer";
import path from "path";

// Storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/images"); // ✅ Save in this folder
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname); // ✅ get extension
    const uniqueName = `img_${Date.now()}${ext}`;
    cb(null, uniqueName); // ✅ filename only
  },
});

const upload = multer({ storage });

export default upload;
