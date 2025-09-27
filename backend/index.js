// import express from 'express';
// import dotenv from 'dotenv';
// dotenv.config();
// import connectDb from './config/db.js';
// import authRouter from './routes/auth.routes.js';
// import cookieParser from 'cookie-parser'
// import cors from 'cors'
// import userRouter from './routes/user.routes.js';
// import geminiResponse from './gemini.js';


// const app = express()

// app.use(cors({
//     origin:"http://localhost:5173",
//     credentials:true
// }))

// const port=process.env.PORT || 8000
// app.use(express.json())
// app.use(cookieParser())
// app.use("/api/auth",authRouter)
// app.use("/api/user",userRouter)




// (async () => {
//   const result = await geminiResponse("Hello", "Shifra", "Ayush");
//   console.log("✅ Gemini Output:", result);
// })();




// // 
// connectDb().then(() => {
//   app.listen(port, () => {
//     console.log("✅ MongoDB connected");
//     console.log(`🚀 Server started on port ${port}`);
//   });
// }).catch((err) => {
//   console.error("❌ Failed to connect MongoDB:", err);
// });


import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import connectDb from './config/db.js';
import authRouter from './routes/auth.routes.js';
import userRouter from './routes/user.routes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import geminiResponse from './gemini.js';

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

const port = process.env.PORT || 8000;

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

// Optional: Gemini test route
app.get("/api/test-gemini", async (req, res) => {
  try {
    const result = await geminiResponse("Hello", "Shifra", "Ayush");
    res.send(result);
  } catch (error) {
    res.status(500).send("Gemini API failed.");
  }
});

connectDb().then(() => {
  app.listen(port, () => {
    console.log("✅ MongoDB connected");
    console.log(`🚀 Server started on port ${port}`);
  });
}).catch((err) => {
  console.error("❌ Failed to connect MongoDB:", err);
});
