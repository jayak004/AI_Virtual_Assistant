// import mongoose from 'mongoose';

// const connectDb=async()=>{
//     try{
//         await mongoose.connect(process.env.MONGODB_URL)
//         console.log("connectd database")
//     } catch(error){
//         console.log(error)
//     };
    
// }

// export default connectDb;


import mongoose from 'mongoose';

const connectDb = async () => {
  try {
    mongoose.set('strictQuery', false);
    mongoose.set('bufferCommands', false); // ⚠️ Important line

    await mongoose.connect(process.env.MONGODB_URL, {
    //   useNewUrlParser: true,
    //   useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000, // 10 seconds timeout
    });

    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default connectDb;
