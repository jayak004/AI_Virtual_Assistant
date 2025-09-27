
// import React, { useContext ,useState} from "react";
// import { UserDataContex } from "../context/userContext";
// import { createRoutesFromElements, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { useEffect } from "react";
// import { useRef } from "react";
// import { CgMenuRight } from "react-icons/cg";
// import { RxCross1 } from "react-icons/rx";
// import ai from "../images/ai.gif"
// import userImg from "../images/user.gif"

// function Home(){
//   const {userData,serverUrl,setUserData ,getGeminiResponse} =useContext(UserDataContex)
//   const navigate =useNavigate()
//   const [listening,setListening] = useState(false)
//   const [userText,setUserText] =useState("")
//   const[aiText,setAiText]=useState("")
//   const isSpeakingRef = useRef(false)
//   const [hem,setHem] = useState(false)
//   const isRecognizingRef=useRef(false)
//   const recognitionRef = useRef(null)
//   const synth = window.speechSynthesis

//   const handleLogOut = async()=>{
//     try {
//       const result = await axios.get(`${serverUrl}/api/auth/logout`,
//         {withCredentials:true})
//         setUserData(null)
//       navigate("/signin")
//     } catch (error) {
//       setUserData(null)
//       console.log(error)
//     }
//   }

//   const startRecognition = () => {
//   if (!isSpeakingRef.current && !isRecognizingRef.current) {
//     try {
//       recognitionRef.current?.start();
//       console.log("startRecognition() triggered");
//     } catch (error) {
//       if (error.name !== "InvalidStateError") {
//         console.error("recognition error:", error);
//       }
//     }
//   }
// };


//   // const startRecognition=()=>{
//   //   if(!isSpeakingRef.current && !isRecognizingRef.current){
//   //   try{
//   //     recognitionRef.current?.start()
//   //     // setListening(true)
//   //   }catch(error){
//   //     if(!error.message.includes("start")){
//   //       console.error("recognition error:",error);
//   //     }
//   //   }
//   //   }
//   // }
 
// //     const speak = (text) => {
// //   const utterance = new SpeechSynthesisUtterance(text);
// //   // utterance.lang='hi-IN';
// //   // const voices = window.speechSynthesis.getVoices()
// //   // const hindiVoice = voices.find(v=> v.lang === 'hi-IN');
// //   // if(hindiVoice){

// //   //   utterance.voice = hindiVoice
// //   // }

// //   isSpeakingRef.current = true
// //   utterance.onend=()=>{
// //     setAiText("")
// //     isSpeakingRef.current=false
// //     setTimeout(()=>{
// //     startRecognition();
// //     },300);
// //     recognitionRef.current?.start()
// //     // startRecognition();
// //   }
// //   synth.cancel();
// //  synth.speak(utterance); // ✅ Correct usage
// // };
// const speak = (text) => {
//   const utterance = new SpeechSynthesisUtterance(text);
//   isSpeakingRef.current = true;

//   utterance.onend = () => {
//     setAiText("");
//     isSpeakingRef.current = false;

//     setTimeout(() => {
//       if (!isRecognizingRef.current && !isSpeakingRef.current) {
//         try {
//           recognitionRef.current?.start();
//           console.log("Started after speaking");
//         } catch (e) {
//           if (e.name !== "InvalidStateError") console.error(e);
//         }
//       }
//     }, 800);
//   };

//   synth.cancel();
//   synth.speak(utterance);
// };



// const handleCommand = (data) => {
//   if (!data || !data.type || !data.response) {
//     console.error("❌ Invalid Gemini response:", data);
//     return;
//   }
//   const { type, userInput, response } = data;
//   speak(response);

//   const openInNewTab = (url) => {
//     setTimeout(() => {
//       window.open(url, '_blank');
//     }, 100); // slight delay
//   };

//   if (type === 'google-search') {
//     const query = encodeURIComponent(userInput);
//     window.open(`https://www.google.com/search?q=${query}`, '_blank');
//   }

//   if (type === 'calculator-open') {
//     window.open(`https://www.google.com/search?q=calculator`, '_blank');
//   }

//   if (type === 'instagram-open') {
//     window.open(`https://www.instagram.com/`, '_blank');
//   }

//   if (type === 'facebook-open') {
//     window.open(`https://www.facebook.com/`, '_blank');
//   }

//   if (type === 'weather-show') {
//     window.open(`https://www.google.com/search?q=weather`, '_blank');
//   }

//   if (type === 'youtube-search' || type === 'youtube-play') {
//     const query = encodeURIComponent(userInput);
//     window.open(`https://www.youtube.com/results?search_query=${query}`, '_blank');
//   }
// };

// // useEffect(() => {
// //   const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

// //   const recognition = new SpeechRecognition();
// //   recognition.continuous = true;
// //   recognition.lang = 'en-US';
// //   recognition.interimResults = false;

// //   recognitionRef.current = recognition;

// //   let isMounted = true;

// //   // ✅ Safe wrapper for recognition.start()
// //   const safeRecognition = () => {
// //     if (!isSpeakingRef.current && !isRecognizingRef.current) {
// //       try {
// //         recognition.start();
// //         console.log("safeRecognition() triggered");
// //       } catch (error) {
// //         if (error.name !== "InvalidStateError") console.error(error);
// //       }
// //     }
// //   };

// //   // ✅ Initial delayed start
// //   const startTimeout = setTimeout(() => {
// //     if (isMounted) safeRecognition();
// //   }, 1000);

// //   recognition.onstart = () => {
// //     console.log("Recognition started");
// //     isRecognizingRef.current = true;
// //     setListening(true);
// //   };

// //   recognition.onend = () => {
// //     console.log("recognition ended");
// //     isRecognizingRef.current = false;
// //     setListening(false);
// //     if (isMounted && !isSpeakingRef.current) {
// //       setTimeout(() => {
// //         if (isMounted) safeRecognition();
// //       }, 1000);
// //     }
// //   };

// //   recognition.onerror = (event) => {
// //     console.warn("Recognition error:", event.error);
// //     isRecognizingRef.current = false;
// //     setListening(false);
// //     if (event.error !== "aborted" && isMounted && !isSpeakingRef.current) {
// //       setTimeout(() => {
// //         if (isMounted) safeRecognition();
// //       }, 1000);
// //     }
// //   };

// //   recognition.onresult = async (e) => {
// //     const transcript = e.results[e.resultIndex][0].transcript.trim();

// //     if (userData?.assistantName && transcript.toLowerCase().includes(userData.assistantName.toLowerCase())) {
// //       setAiText("");
// //       setUserText(transcript);
// //       recognition.stop();
// //       isRecognizingRef.current = false;
// //       setListening(false);

// //       const data = await getGeminiResponse(transcript);

// //       handleCommand(data);
// //       setAiText(data.response);
// //       setUserText("");
// //     }
// //   };

// //   // ✅ Redundancy safety check every 1 second
// //   const fallback = setInterval(() => {
// //     if (!isSpeakingRef.current && !isRecognizingRef.current) {
// //       safeRecognition();
// //     }
// //   }, 1000);

// //   // ✅ Trigger initial safe recognition
// //   safeRecognition();

// //   return () => {
// //     isMounted = false;
// //     recognition.stop();
// //     setListening(false);
// //     isRecognizingRef.current = false;
// //     clearTimeout(startTimeout);
// //     clearInterval(fallback);
// //   };
// // }, [userData]);



// useEffect(() => {
//   const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

//   const recognition = new SpeechRecognition();
//   recognition.continuous = true;
//   recognition.lang = 'en-US';
//   recognition.interimResults = false

//   recognitionRef.current = recognition;

//   let isMounted = true;

//   const startTimeout = setTimeout(()=>{
//     if(isMounted && !isSpeakingRef.current && !isRecognizingRef.current){
//       try{
//         recognition.start();
//         console.log("recognition request to start")
//       } catch(e){
//         if(e.name !== "InvalidStateError"){
//           console.log(e);
//         }
//       }
//     }
//   },1000)



//   // const isRecognizingRef ={current:false}

//   const safeRecognition = () => {
//   if (!isSpeakingRef.current && !isRecognizingRef.current) {
//     try {
//       recognition.start();
//       console.log("safeRecognition() triggered");
//     } catch (error) {
//       if (error.name !== "InvalidStateError") console.error(error);
//     }
//   }
// };

   
//   recognition.onstart =()=>{
//     console.log("Recognition started");
//     isRecognizingRef.current=true;
//     setListening(true);
//   }

//   recognition.onend=()=>{
//     console.log("recognition ended")
//     isRecognizingRef.current=false;
//     setListening(false);
//     if(isMounted && !isSpeakingRef.current){
//       setTimeout(()=>{
//         if(isMounted){
//           try{
//             recognition.start();
//             console.log("Recognition restarted")
//           }catch(e){
//             if(e.name !== " InvalidStateError") console.error(e);
//           }
//         }
//       },1000)
//     }
//   }

 
//   recognition.onerror =(event)=>{
//     console.warn("Recognition error:",event.error);
//     isRecognizingRef.current=false;
//     setListening(false)
//     if(event.error !== "aborted" && isMounted && !isSpeakingRef.current){
//       setTimeout(()=>{
//         if(isMounted){
//           try{
//             recognition.start();
//             console.log("Recognition restartd after error");
//           }catch(e){
//             if(e.name !== " InvalidStateError") console.error(e);
//           }
//         }
        
//       },1000)
//     }
//   }


//   recognition.onresult = async (e) => {
//     const transcript = e.results[e.resultIndex][0].transcript.trim();
    

//     if (userData?.assistantName && transcript.toLowerCase().includes(userData.assistantName.toLowerCase())) {
//       setAiText("")
//       setUserText(transcript)
//       recognition.stop()
//       isRecognizingRef.current=false
//       setListening(false)
      
//       const data = await getGeminiResponse(transcript);
      
//       // speak(data.response);
//       handleCommand(data)
//       setAiText(data.response)
//       setUserText("")
//     }
//   }; 

//   const fallback = setInterval(()=>{
//     if(!isSpeakingRef.current && !isRecognizingRef.current){
//       safeRecognition()
//     }
//   },1000)

//   safeRecognition()
//   return () =>{
//        isMounted =false;
//      recognition.stop();
//   setListening(false)
//   isRecognizingRef.current=false
//   clearTimeout(startTimeout);
//   }
//   // Cleanup on unmount
// }, [userData]);


//   return(
//     <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353]
//         flex justify-center items-center flex-col  gap-[20px] overflow-hidden">

//             <CgMenuRight  className=" absolute lg:hidden text-white  top-[20px] 
//             right-[20px] w-[25px] h-[25px] " onClick={()=>setHem(true)}/>

//             <div 
//             className={` absolute lg:hidden top-0 w-full h-full bg-[#00000050] backdrop-blur-lg p-[20px]
//             flex flex-col gap-[20px] items-start ${hem?"translate-x-0":"translate-x-full"}
//             transition-transform`}>

//              <RxCross1  className=" text-white absolute top-[20px] 
//             right-[20px] w-[25px] h-[25px] " onClick={()=>setHem(false)}/>

//              <button className="min-w-[150px] h-[40px]  text-black font-semibold 
//           bg-white rounded-full cursor-pointer
//             text-[19px] " onClick={handleLogOut}> Log Out</button>

//            <button className="min-w-[150px] h-[40px]  text-black font-semibold bg-white
//              rounded-full  cursor-pointer text-[19px] px-[10px] py-[5px]   " onClick={()=>navigate("/customize")}>
//               Customize your Assistant
//              </button>
//              <div className="w-full h-[2px] bg-gray-400"> </div>
//              <h1 className="text-white font-semibold text-[19px]">History</h1>

//              <div className="w-full h-[400px] gap-[20px] overflow-y-auto flex flex-col"> 
//               {userData.history?.map((his)=>(
//                 <span className="text-gray-200 text-[18px] truncate ">{his}</span>
//               ))}
//              </div>
           
//             </div>
//            <button className="min-w-[150px] h-[40px] mt-[30px] text-black font-semibold absolute
//            hidden lg:block
//            top-[20px] right-[20px] bg-white rounded-full cursor-pointer
//             text-[19px] " onClick={handleLogOut}> Log Out</button>

//            <button className="min-w-[150px] h-[40px] mt-[30px] text-black font-semibold bg-white absolute 
//            top-[100px] right-[20px]
//              rounded-full  cursor-pointer text-[19px] px-[10px] py-[5px]   hidden lg:block" onClick={()=>navigate("/customize")}>
//               Customize your Assistant
//              </button> 
  

//           <div className="w-[250px] h-[350px] flex justify-center
//           items-center overflow-hidden rounded-4xl shadow-lg">
//             <img src ={userData?.assistantImage} alt=" " className="h-600px object-cover" />
//           </div>
//          <h1 className="text-white text-[18px] font-semibold"> I'm {userData?.assistantName}</h1>
//          {!aiText && <img src={userImg} alt="" className="w-[200px]"/>}
//          {aiText && <img src={ai} alt="" className="w-[200px]"/>}
//          <h1 className='text-white text-[18px] font- font-semibold text-wrap' >{userText?userText:aiText?aiText:null}</h1>
//     </div>
//   );
// }

// export default Home


import React, { useContext, useState, useEffect, useRef } from "react";
import { UserDataContex } from "../context/userContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CgMenuRight } from "react-icons/cg";
import { RxCross1 } from "react-icons/rx";
import ai from "../images/ai.gif";
import userImg from "../images/user.gif";

function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } = useContext(UserDataContex);
  const navigate = useNavigate();
  const [listening, setListening] = useState(false);
  const [userText, setUserText] = useState("");
  const [aiText, setAiText] = useState("");
  const [hem, setHem] = useState(false);

  const isSpeakingRef = useRef(false);
  const isRecognizingRef = useRef(false);
  const recognitionRef = useRef(null);
  const manuallyStoppedRef = useRef(false);
  const synth = window.speechSynthesis;

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      setUserData(null);
      navigate("/signin");
    } catch (error) {
      setUserData(null);
      console.log(error);
    }
  };

  // const speak = (text) => {
  //   const utterance = new SpeechSynthesisUtterance(text);
  //   isSpeakingRef.current = true;

  //   utterance.onend = () => {
  //     setAiText("");
  //     isSpeakingRef.current = false;

  //     setTimeout(() => {
  //       if (!isRecognizingRef.current && !isSpeakingRef.current && !manuallyStoppedRef.current) {
  //         try {
  //           recognitionRef.current?.start();
  //           console.log("Started after speaking");
  //         } catch (e) {
  //           if (e.name !== "InvalidStateError") console.error(e);
  //         }
  //       }
  //     }, 800);
  //   };

  //   synth.cancel();
  //   synth.speak(utterance);
  // };

  const speak = (text) => {
  const utterance = new SpeechSynthesisUtterance(text);
  isSpeakingRef.current = true;

  // Language detection (very basic)
  const isHindi = /[\u0900-\u097F]/.test(text); // Checks for Devanagari script

  if (isHindi) {
    utterance.lang = 'hi-IN';
    utterance.rate = 1.1;
    utterance.pitch = 1;
  } else {
    utterance.lang = 'en-US';
    utterance.rate = 1.3;
    utterance.pitch = 1.1;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find((voice) =>
      voice.name.toLowerCase().includes("female") ||
      voice.name.toLowerCase().includes("samantha") ||
      voice.name.toLowerCase().includes("zira")
    );

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
  }

  utterance.onend = () => {
    setAiText("");
    isSpeakingRef.current = false;

    setTimeout(() => {
      if (!isRecognizingRef.current && !isSpeakingRef.current && !manuallyStoppedRef.current) {
        try {
          recognitionRef.current?.start();
          console.log("Started after speaking");
        } catch (e) {
          if (e.name !== "InvalidStateError") console.error(e);
        }
      }
    }, 800);
  };

  synth.cancel();
  synth.speak(utterance);
};

  const handleCommand = (data) => {
    if (!data || !data.type || !data.response) return;

    const { type, userInput, response } = data;
    speak(response);

    const query = encodeURIComponent(userInput);
    if (type === "google-search") window.open(`https://www.google.com/search?q=${query}`, "_blank");
    if (type === "calculator-open") window.open(`https://www.google.com/search?q=calculator`, "_blank");
    if (type === "instagram-open") window.open(`https://www.instagram.com/`, "_blank");
    if (type === "facebook-open") window.open(`https://www.facebook.com/`, "_blank");
    if (type === "weather-show") window.open(`https://www.google.com/search?q=weather`, "_blank");
    if (type === "youtube-search" || type === "youtube-play")
      window.open(`https://www.youtube.com/results?search_query=${query}`, "_blank");
  };

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognitionRef.current = recognition;

    let isMounted = true;

    const safeRecognition = () => {
      if (!isSpeakingRef.current && !isRecognizingRef.current && !manuallyStoppedRef.current) {
        try {
          recognition.start();
          console.log("safeRecognition() triggered");
        } catch (error) {
          if (error.name !== "InvalidStateError") console.error(error);
        }
      }
    };

    const startTimeout = setTimeout(() => {
      if (isMounted) safeRecognition();
    }, 1000);

    recognition.onstart = () => {
      console.log("Recognition started");
      isRecognizingRef.current = true;
      setListening(true);
    };

    recognition.onend = () => {
      console.log("Recognition ended");
      isRecognizingRef.current = false;
      setListening(false);
      if (isMounted && !isSpeakingRef.current && !manuallyStoppedRef.current) {
        setTimeout(() => {
          if (isMounted) safeRecognition();
        }, 1000);
      }
    };

    recognition.onerror = (event) => {
      console.warn("Recognition error:", event.error);
      isRecognizingRef.current = false;
      setListening(false);
      if (event.error !== "aborted" && isMounted && !isSpeakingRef.current && !manuallyStoppedRef.current) {
        setTimeout(() => {
          if (isMounted) safeRecognition();
        }, 1000);
      }
    };

    recognition.onresult = async (e) => {
      const transcript = e.results[e.resultIndex][0].transcript.trim();
      console.log("Heard:", transcript);

      if (userData?.assistantName && transcript.toLowerCase().includes(userData.assistantName.toLowerCase())) {
        setAiText("");
        setUserText(transcript);
        manuallyStoppedRef.current = true;
        recognition.stop();
        isRecognizingRef.current = false;
        setListening(false);

        const data = await getGeminiResponse(transcript);
        handleCommand(data);
        setAiText(data.response);
        setUserText("");

        manuallyStoppedRef.current = false;
      }
    };

    const fallback = setInterval(() => {
      if (!isSpeakingRef.current && !isRecognizingRef.current && !manuallyStoppedRef.current) {
        safeRecognition();
      }
    }, 2000);

    safeRecognition();

    const greeting = new SpeechSynthesisUtterance(`Hello ${userData.name},
      what can I help you with? `);
      greeting.lang='hi-IN';
      window.speechSynthesis.speak(greeting);

    return () => {
      isMounted = false;
      recognition.stop();
      clearTimeout(startTimeout);
      clearInterval(fallback);
      setListening(false);
      isRecognizingRef.current = false;
      manuallyStoppedRef.current = false;
    };
  }, [userData]);

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col gap-[20px] overflow-hidden">
      <CgMenuRight className="absolute lg:hidden text-white top-[20px] right-[20px] w-[25px] h-[25px]" onClick={() => setHem(true)} />

      <div className={`absolute lg:hidden top-0 w-full h-full bg-[#00000050] backdrop-blur-lg p-[20px] flex flex-col gap-[20px] items-start ${hem ? "translate-x-0" : "translate-x-full"} transition-transform`}>
        <RxCross1 className="text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]" onClick={() => setHem(false)} />

        <button className="min-w-[150px] h-[40px] text-black font-semibold bg-white rounded-full text-[19px]" onClick={handleLogOut}>Log Out</button>
        <button className="min-w-[150px] h-[40px] text-black font-semibold bg-white rounded-full text-[19px]" onClick={() => navigate("/customize")}>Customize your Assistant</button>

        <div className="w-full h-[2px] bg-gray-400" />
        <h1 className="text-white font-semibold text-[19px]">History</h1>

        <div className="w-full h-[400px] gap-[20px] overflow-y-auto flex flex-col">
          {userData.history?.map((his, idx) => (
            <span key={idx} className="text-gray-200 text-[18px] truncate">{his}</span>
          ))}
        </div>
      </div>

      <button className="hidden lg:block min-w-[150px] h-[40px] mt-[30px] text-black font-semibold bg-white rounded-full text-[19px] absolute top-[20px] right-[20px]" onClick={handleLogOut}>Log Out</button>
      <button className="hidden lg:block min-w-[150px] h-[40px] mt-[30px] text-black font-semibold bg-white rounded-full text-[19px] absolute top-[100px] right-[20px]" onClick={() => navigate("/customize")}>Customize your Assistant</button>

      <div className="w-[250px] h-[350px] flex justify-center items-center overflow-hidden rounded-4xl shadow-lg">
        <img src={userData?.assistantImage} alt="assistant" className="h-600px object-cover" />
      </div>

      <h1 className="text-white text-[18px] font-semibold">I'm {userData?.assistantName}</h1>
      {!aiText && <img src={userImg} alt="user" className="w-[200px]" />}
      {aiText && <img src={ai} alt="ai" className="w-[200px]" />}
      <h1 className='text-white text-[18px] font-semibold text-wrap'>{userText || aiText || null}</h1>
    </div>
  );
}

export default Home;
