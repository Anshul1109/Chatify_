import mongoose from "mongoose";

// const connectDb = async () => {
//   try {
//     await mongoose.connect(process.env.MONGODB_URL);
//     console.log("Db connected");
//   } catch (error) {
//     console.log("Db error", error.message);
//   }
// };

// normal fun bhii use kar sakte he

const connectDb = async function () {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Db connected");
  } catch (error) {
    console.log("Db error", error.message);
  }
};

export default connectDb;
