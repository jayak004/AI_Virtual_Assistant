// import jwt from 'jsonwebtoken'
// const isAuth = async(req,res,next)=>{
//     try {
//         const token = req.cookies.token
//         if(!token){
//             return res.status(400).json({message:"token is found"})
//         }

//         const verifyToken = await jwt.verify(token,process.env.JWT_SECRET)
//         req.userId = verifyToken.userId
//         next()
//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({message:"isAuth error"})
//     }
// }
// export default isAuth

// 


// 
import jwt from 'jsonwebtoken';

const isAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    


    if (!token) {
      console.log("❌ No token found in cookies");
      return res.status(400).json({ message: "No token found" });
    }

    const verifyToken = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = verifyToken.userId;
    next();
  } catch (error) {
    console.log("❌ isAuth Error:", error.message);
    return res.status(500).json({ message: "Invalid token or not authorized" });
  }
};

export default isAuth;
