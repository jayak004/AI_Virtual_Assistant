// import React, { createContext, useEffect, useState } from "react";
// export const UserDataContex = createContext()
// import axios from "axios";

// function UserContext({children}){

//     const serverUrl ="http://localhost:8000"
//     const [ userData,setUserData]= useState(null)
//      const[frontendImage,setFrontendImage]=useState(null)
//       const[backendImage,setBackendImage]=useState(null)
//       const[selectImage,setSelectImage]=useState(null)


//     const handleCurrentUser = async () =>{
//       try {
//         const result = await axios.get(`${serverUrl}/api/user/current`,{withCredentials:true})
//         setUserData(result.data)
//         console.log(result.data)
//       } catch (error) {
//         console.log(error)
//       }
//     }

//     // const getGeminiResponse = async ( command)=>{
//     //   try {
//     //          const result = await axios.post(`${serverUrl}/api/user/asktoassistant`,
//     //           {command},{withCredentials:true})
             
//     //          return result.data
//     //   } catch (error) {
//     //     console.log(error)
//     //   }
//     // }   
         


//     const getGeminiResponse = async (command) => {
//   try {
//     const result = await axios.post(`${serverUrl}/api/user/asktoassistant`,
//       {
//         command,
//         assistantName: "Shifra",
//         userName: "Ayush"
//       },
//       {
//         withCredentials: true
//       });

//     return result.data;
//   } catch (error) {
//     console.error("❌ Gemini API error:", error.response?.data || error.message);
//   }
// };


        

//     useEffect(()=>{
//       handleCurrentUser()
//     },[])

//       const value = {
//     serverUrl,
//     userData,
//     setUserData,backendImage,setBackendImage,
//     frontendImage,setFrontendImage,selectImage,setSelectImage,
//     getGeminiResponse
//   };


//     return(
//       <div>
//         <UserDataContex.Provider value={value}>
//          {children} 
//          </UserDataContex.Provider>
//       </div>
//     )
// }

// export default UserContext



import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const UserDataContex = createContext();

function UserContext({ children }) {
  const serverUrl = "http://localhost:8000";

  const [userData, setUserData] = useState(null);
  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);
  const [selectImage, setSelectImage] = useState(null);

  // ✅ Fetch current user from backend
  const handleCurrentUser = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/user/current`, {
        withCredentials: true,
      });
      setUserData(result.data);
      console.log(result.data);
    } catch (error) {
      console.log("❌ Current user fetch error:", error);
    }
  };

  // ✅ Get Gemini response
  const getGeminiResponse = async (command) => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/user/asktoassistant`,
        {
          command,
           assistantName: userData?.assistantName || "Shifra",
        userName: userData?.email, // ✅ fixe
        },
        {
          withCredentials: true,
        }
      );

      return result.data;
    } catch (error) {
      console.error("❌ Gemini API error:", error.response?.data || error.message);
    }
  };

  // 🔁 On mount, fetch current user
  useEffect(() => {
    handleCurrentUser();
  }, []);

  const value = {
    serverUrl,
    userData,
    setUserData,
    frontendImage,
    setFrontendImage,
    backendImage,
    setBackendImage,
    selectImage,
    setSelectImage,
    getGeminiResponse,
  };

  return (
    <UserDataContex.Provider value={value}>
      {children}
    </UserDataContex.Provider>
  );
}

export default UserContext;
