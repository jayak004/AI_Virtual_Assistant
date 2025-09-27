import React, { useContext } from "react";
import { UserDataContex } from "../context/userContext";

function Card({image}){
    const{
         serverUrl,
    userData,
    setUserData,backendImage,setBackendImage,
    frontendImage,setFrontendImage,selectImage,setSelectImage
    } =useContext(UserDataContex)
    return(
        <div className={`w-[70px] h-[140px] lg:w-[150px] lg:h-[250px] bg-[#030326] border-2
        border-[blue] rounded-2xl overflow-hidden 
        hover:shadow-2xl hover:shadow-blue-900 cursor-pointer
        hover:border-4 hover:border-white
         ${selectImage==image?"border-4 border-white shadow-2xl shadow-blue-900":null}`} onClick={()=>{
            setSelectImage(image)
            setBackendImage(null)
            setFrontendImage(null)
            }}>
           
         
         <img src={image} className="h-full object-cover" />

        </div>
    )
}

export default Card