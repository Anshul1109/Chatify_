import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // normal function bhii de sakte he
    cb(null, "./public");
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

export const upload = multer({ storage }); // multer fun takes a storage engine obj and returns a upload obj wgich is used to create middleware and handling file uploads  ,yahi pe multer req obj me file field link kr rha he

// properties of upload obj
/* 
upload.single(fieldname) --- upload only one file 
upload.array(fieldname, maxCount) --- upload multiple files
upload.none()  --- upload only text fields 
upload.fields ([...]) === upload multiple fields 

*/

/*  point to be remember 
sabse phele apn se storage bnaya then middleware banaya (upload) 
*/
