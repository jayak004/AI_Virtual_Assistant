import React, { useRef, useState } from "react";
import { RiImageAddLine } from "react-icons/ri";
import Card from "../components/Card";
import image1 from '../images/image1.png'
import image2 from '../images/image2.jpg'
import image3 from '../images/authBg.png'
import image4 from '../images/image4.png'
import image5 from '../images/image5.png'
import image6 from '../images/image6.jpeg'
import image7 from '../images/image7.jpeg'
import { useContext } from "react";
import { UserDataContex } from "../context/userContext";
import { useNavigate } from "react-router-dom";
import { MdKeyboardBackspace } from "react-icons/md";


function Customize(){
    
  const{  serverUrl,
    userData,
    setUserData,backendImage,setBackendImage,
    frontendImage,setFrontendImage,selectImage,setSelectImage} = useContext(UserDataContex)
 const navigate =useNavigate()
  const inputImage = useRef()

  const handleImage=(e)=>{
    const file = e.target.files[0]
    setBackendImage(file)
    setFrontendImage(URL.createObjectURL(file))

    setUserData((prev) => ({
  ...prev,
  image: imageUrl,
  assistantName: prev.assistantName || "Assistant", // fallback
}));
  }


    return(
      

        <div className="w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353]
        flex justify-center items-center flex-col p-[20px]">

           <MdKeyboardBackspace  className="absolute top-[30px] left-[30px]
                     text-white cursor-pointer w-[25px] h-[25px]" onClick={()=>{
                       console.log("🔍 userData before going to `/`:", userData);
                      navigate("/")}}/>
                    
          
          <h1 className="text-white mb-[40px] text-[30px]
          text-center ">Select your <span className="text-blue-300">Assistant Image</span></h1>

          <div className="w-full max-w-[50%] flex justify-center
          items-center flex-wrap gap-[15px]">

          <Card image={image1}/>
          <Card image={image2}/>
          <Card image={image3}/>
          <Card image={image4}/>
          <Card image={image5}/>
          <Card image={image6}/>
          <Card image={image7}/>

                  <div className={`w-[70px] h-[140px] lg:w-[150px] lg:h-[250px] bg-[#030326] border-2
        border-[blue] rounded-2xl overflow-hidden 
        hover:shadow-2xl hover:shadow-blue-900 cursor-pointer
        hover:border-4 hover:border-white flex items-center justify-center 
         ${selectImage=="input"?"border-4 border-white shadow-2xl shadow-blue-900":null}
        `}
        onClick={() =>{
           inputImage.current.click()
           setSelectImage("input")
           }}>

          {!frontendImage &&  <RiImageAddLine className="text-white w-[40px] h-[40px]"/> }
          {frontendImage && <img src ={frontendImage}className="h-full object-cover"/>}

            
        </div>
        <input type="file" accept="image/*" ref={inputImage} hidden
        onChange={handleImage} />

          </div>
           {selectImage && <button className="min-w-[150px] h-[40px] mt-[10px] text-black font-semibold cusrsor-pointer bg-white rounded-full
             text-[19px]" onClick={()=>navigate('/customize2')}>Next </button>}
            
        </div>
    )
}


export default Customize