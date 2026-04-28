import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    let token = req.cookies.token;
    if (!token) {
      return res.status(400).json({ message: "Token not found" });
    }

    let verifyToken = await jwt.verify(token, process.env.JWT_SECRET_KEY);
    // console.log(verifyToken);
    // console.log(verifyToken.userId);

    req.userId = verifyToken.userId;
    next();
  } catch (error) {
    return res.status(500).json({ message: `isAuth error ${error}` });
  }
};

export default isAuth;
