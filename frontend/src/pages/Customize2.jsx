import React, { useContext, useState } from "react";
import { UserDataContex } from "../context/userContext";
import axios from "axios";
import { MdKeyboardBackspace } from "react-icons/md";
import { useNavigate } from "react-router-dom";

function Customize2(){
      const{userData,backendImage,selectImage,serverUrl,setUserData}=useContext(UserDataContex)
    const [assistantName,setAssistantName] =useState(userData?.assistantName || "")
    const [loading,setLoading]= useState(false)
    const navigate = useNavigate()
         
    const handleUpdateAssistant = async()=>{
      setLoading(true)
          try {
            let formData = new FormData()
            formData.append("assistantName",assistantName)
            if(backendImage){
              formData.append("assistantImage",backendImage)
            }else{
              formData.append("imageUrl",selectImage)
            }
             const result = await axios.post(`${serverUrl}/api/user/update`,
              formData,{withCredentials:true}
             )
              setLoading(false)
             console.log(result.data)
             setUserData(result.data)
             navigate("/")
          } catch (error) {
            setLoading(false)
            console.log(error)
          }
         }

    return(
        <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353]
        flex justify-center items-center flex-col p-[20px] relative">
          <MdKeyboardBackspace  className="absolute top-[30px] left-[30px]
           text-white cursor-pointer w-[25px] h-[25px]" onClick={()=>navigate("/customize")}/>
          
          <h1 className="text-white mb-[40px] text-[30px]
          text-center ">Enter your <span className="text-blue-300">Assistant Name</span></h1>

          <input type="text" placeholder="eg.shifra " className="w-lg
             h-[40px] outline-none border-2 border-white bg-transparent
               text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full
                text-[18px]" required  onChange={(e)=>setAssistantName(e.target.value)} value={assistantName}></input>

                   {assistantName &&  <button className="min-w-[300px] h-[40px] mt-[30px] text-black font-semibold cusrsor-pointer bg-white rounded-full
             text-[19px]" disabled={loading} onClick={()=>{
              handleUpdateAssistant()}
             }> {!loading? "Finally Create Your Assistant":"Loading..." }</button>}
              
              <MdKeyboardBackspace />
                 
 
            
            </div>
          
    )
}

export default Customize2