import express from "express";
import {
  editProfile,
  getCurrUser,
  getOtherUsers,
  search,
} from "../controllers/user.controller.js";
import isAuth from "../middlewares/isAuth.js";
import { upload } from "../middlewares/multer.js";

const userRouter = express.Router();

userRouter.get("/current", isAuth, getCurrUser);
userRouter.get("/others", isAuth, getOtherUsers); //saare users ka data lene ke liye
userRouter.put("/profile", isAuth, upload.single("image"), editProfile);
userRouter.get("/search", isAuth, search);
//upload is a multer middleware it takes filedname (frontend pe img ka naam he woh ), jb data file ke format me hoga
//  like (multipart/form-data) then .single usko read karega and parse karega or last me jo argu apn pass kie he usko jo file aai he uske naam se match karega , match hua toh file ko obj me convert kr dega and req
//  obj me attach kr dega

export default userRouter;
