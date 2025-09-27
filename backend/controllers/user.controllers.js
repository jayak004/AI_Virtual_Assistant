import { json, response } from "express"
import geminiResponse from "../gemini.js"
import user from "../models/user.model.js"
import User from "../models/user.model.js"
import moment from "moment";
export const getCurrentUser = async (req, res) => {
  try {
    const userId = req.userId
    const user = await User.findById(userId).select("-password")
    if (!user) {
      return res.status(400).json({ message: "user not found" })
    }

    return res.status(200).json(user)
  } catch (error) {
    return res.status(400).json({ message: "get current user not found" })
  }
}

// 



// 




export const updateAssistant = async (req, res) => {
  try {


    const { assistantName, imageUrl } = req.body;

    let assistantImage;

    if (req.file) {
      assistantImage = `/images/${req.file.filename}`;
    } else {
      assistantImage = imageUrl;
    }

    // ✅ Validation check
    if (!assistantName || !assistantImage) {
      return res.status(400).json({ message: "Missing assistant name or image" });
    }

    // ✅ Make sure 'assistantImage' is saved as key
    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        assistantName,
        assistantImage, // ✅ match your frontend's key
      },
      { new: true }
    ).select("-password");

    return res.status(200).json(user);
  } catch (error) {
    console.log("❌ updateAssistant Error:", error);
    return res.status(500).json({ message: "update assistant error", error });
  }
};


 

// export const askToAssistant = async (req, res) => {
//   try {
//     const { command, assistantName, userName } = req.body;

//     if (!command || !assistantName || !userName) {
//       return res.status(400).json({ message: "Missing required fields." });
//     }

//     console.log("📥 Received command:", command);

//     const rawResult = await geminiResponse(command, assistantName, userName);

//     if (!rawResult) {
//       return res.status(500).json({ message: "Empty response from Gemini API." });
//     }

//     // 🧹 Remove markdown formatting (```json ... ```)
//     const cleaned = rawResult.replace(/```json\n?/, "").replace(/```$/, "");

//     let parsedResult;
//     try {
//       parsedResult = JSON.parse(cleaned);
//     } catch (err) {
//       console.error("❌ Failed to parse Gemini response:", err.message);
//       return res.status(500).json({ message: "Invalid JSON format from Gemini response." });
//     }

//     return res.status(200).json(parsedResult);
//   } catch (error) {
//     console.error("❌ Gemini API Error:", error.message);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };





//   switch (type) {
//     case 'get-date':
//       return res.json({
//         type,
//         userInput: gemResult.userInput,
//         response: `current date is ${moment().format("YYYY-MM-DD")}`
//       });

//     case 'get-time':
//       return res.json({
//         type,
//         userInput: gemResult.userInput,
//         response: `current time is ${moment().format("hh:mm A")}`
//       });

//     case 'get-day':
//       return res.json({
//         type,
//         userInput: gemResult.userInput,
//         response: `Today is ${moment().format("dddd")}`
//       });

//     case 'get-month':
//       return res.json({
//         type,
//         userInput: gemResult.userInput,
//         response: `Today is ${moment().format("MMMM")}`
//       });

//     case 'google-search':
//     case 'youtube-search':
//     case 'youtube-play':
//     case 'general':
//     case 'calculator-open':
//     case 'instagram-open':
//     case 'facebook-open':
//     case 'weather-show':
//       return res.json({
//       type,
//         userInput: gemResult.userInput,
//           response: gemResult.response,
//           });
        
//           default:
//             return res.status(400).json({response:"I didn't  understand that command."})
//         }
          
//     }catch(error){
//     return res.status(500).json({response:"ask to assistant"})
// }
// }
         

    



export const askToAssistant = async (req, res) => {
  try {
    const { command, assistantName, userName } = req.body;

const user = await User.findOne({ email: userName }); // 👈 userName is user's email
if (!user) {
  return res.status(404).json({ message: "User not found." });
}

user.history.push(command);
await user.save();

console.log("📨 Incoming request:", req.body);

    if (!command || !assistantName || !userName) {
      return res.status(400).json({ message: "Missing required fields." });
    }

    

    const rawResult = await geminiResponse(command, assistantName, userName);

    if (!rawResult) {
      return res.status(500).json({ message: "Empty response from Gemini API." });
    }

    // 🧹 Remove markdown formatting
    const cleaned = rawResult.replace(/```json\n?/, "").replace(/```$/, "");

    let gemResult;
    try {
      gemResult = JSON.parse(cleaned);
    } catch (err) {
      console.error("❌ Failed to parse Gemini response:", err.message);
      return res.status(500).json({ message: "Invalid JSON format from Gemini response." });
    }

    const { type } = gemResult;

    switch (type) {
      case 'get-date':
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Current date is ${moment().format("YYYY-MM-DD")}`
        });

      case 'get-time':
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Current time is ${moment().format("hh:mm A")}`
        });

      case 'get-day':
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Today is ${moment().format("dddd")}`
        });

      case 'get-month':
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `Today is ${moment().format("MMMM")}`
        });

      case 'google-search':
      case 'youtube-search':
      case 'youtube-play':
      case 'general':
      case 'calculator-open':
      case 'instagram-open':
      case 'facebook-open':
      case 'weather-show':
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response,
        });

      default:
        return res.status(400).json({ response: "I didn't understand that command." });
    }

  } catch (error) {
    console.error("❌ Gemini API Error:", error.message);
    return res.status(500).json({ response: "ask to assistant" });
  }
};
