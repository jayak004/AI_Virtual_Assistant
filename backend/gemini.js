// import axios from "axios"
// const geminiResponse = async(command,assistantName,userName)=>{
//     try {

//         const apiUrl = process.env.GEMINI_API_URL
//          const prompt =` Yor are a virtual assistant ${assistantName} created by ${userName}.
//          You are not Google. You will now behave like a voice-enabled assistant.
         
//          Your task is to understand the user's natural language input and respond with a JSON
//          object like this:

//          { 
//             "type":"general | "google_search" | "youtube_search" | "youtube_play" |
//             "get_time" | "get_date" | "get_day" | "get_month" | "calculator_open" |
//             "instagram_open" | "facebook_open" | " weather_open",
//             "userInput": "<original user input>" { only remove your name from userinput if exists}
//             and agar kisi ne google ua youtube pe kuch serach karne ka bola hai to
//             userInput me only wo search wala text jaye,
//             "response":"<a short spoken response to read out loud to the user>"
//          }
//             Instruction:
//             -"type":detemine the intent of the user.
//             -"userInput": original sentence the user spoke.
//             -"response": A short voice-friendly reply e.g.,"sure,playing it now","Here's
//             what I found","Today is tuesday",etc.

//             Type meanings:
//             -"general":if it's a factual or information question.
//             -"google_search": if user want to search something on Google.
//             -"youtube_search": if user want to search something on Youtube.
//             -"youtube_play": if user want to directly playa vidio or song .
//              -"calculator_open":if user want to open calculator.
//              -"instagram_open":if user want to open calculator.
//              -"facebook_open":if user want to open calculator.
//              -"weather-show":if user want to know weather.
//              -"get_time": if user asks for current time.
//              -"get_date": if user asks for today's date.
//              -"get_month": if user asks for the current month.

//              Important:
//              - Use "{author name}" agar koi puche tume kisne banaya
//              -Respond ONLY with a valid JSON object exactly as specified. Do NOT add explanation or extra text. Your response MUST start with { and end with }.
             
             
//              now your userInput- ${command} `;
         
         
         
         
         


//         const result = await axios.post(apiUrl,{
//             "contents": [{
//              "parts": [{"text":prompt}]
//           }]
//          })

//          return result.data.candidates[0].content.parts[0].text
        
//     } catch (error) {
//         console.log(error)
//     }
// }
// export default geminiResponse


import axios from "axios";

const geminiResponse = async (command, assistantName, userName) => {
  try {
    const apiUrl = process.env.GEMINI_API_URL;
    


    const prompt = `You are a virtual assistant ${assistantName} created by ${userName}.
You are not Google. You will now behave like a voice-enabled assistant.

Your task is to understand the user's natural language input and respond with a JSON
object like this:

{
  "type": "general" | "google-search" | "youtube-search" | "youtube-play" |
           "get-time" | "get-date" | "get-day" | "get-month" |
           "calculator-open" | "instagram-open" | "facebook-open" | "weather-open",
  "userInput": "<original user input without your name>",
  "response": "<a short spoken response>"
}

 Type meanings:
             -"general":if it's a factual or information question.aur agar koi aisa quetion
             puchta hai jiska answer tume pata hai usko bhi general ki category me rakho bas short
             answer dena
             -"google-search": if user want to search something on Google.
             -"youtube-search": if user want to search something on Youtube.
             -"youtube-play": if user want to directly playa vidio or song .
              -"calculator-open":if user want to open calculator.
              -"instagram-open":if user want to open calculator.
              -"facebook-open":if user want to open calculator.
              -"weather-show":if user want to know weather.
              -"get-time": if user asks for current time.
              -"get-date": if user asks for today's date.
              -"get-month": if user asks for the current month.

Instructions:
- Only return a valid JSON object (starting with { and ending with }).
- DO NOT include explanations or extra text.
- Short responses like: "Sure, opening it now", "Today is Monday", etc.
- If the user asks 'who made you', use the author name: ${userName} 


Now your userInput: ${command}
`;

    const response = await axios.post(apiUrl, {
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ]
    });

    return response.data.candidates[0].content.parts[0].text;

  } catch (error) {
    console.error("❌ Gemini API Error:", error.message);
    throw new Error("Internal server error");
  }
};

export default geminiResponse;
