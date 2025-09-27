import React, { useState } from "react";
import bg from '../images/authBg.png'
import { IoIosEye } from "react-icons/io";
import { IoIosEyeOff } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { useContext } from "react";
import { UserDataContex } from "../context/userContext";
import axios from "axios"

function SignUp() {
  const [showPassword, setShowPassword] = useState(false)
  const{serverUrl,userData,setUserData}=useContext(UserDataContex)
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
   const [loading,setLoading] = useState(false)
  const [password, setPassword] = useState("")

  const[err,setErr]=useState("")

 const handleSignUp = async(e)=>{
  e.preventDefault();
  setErr("")
  setLoading(true)
  try {
    

    let result = await axios.post(`${serverUrl}/api/auth/signup`,{
      name,email,password
    },{withCredentials:true})
    setUserData(result.data)
    setLoading(false)
    
  } catch (error) {
    console.log(error)
    setUserData(null)
    setErr(error.response.data.message)
    setLoading(false)
    navigate("/customize")
  }

 }


  return (
    <div className='w-full h-[100vh] bg-cover flex justify-center
        items-center ' style={{ backgroundImage: `url(${bg})` }}>

      <form className="w-[40%] h-[600px] max-w[300px] bg-[#00000036]
        backdrop-blur-md shadow-1g shadow-black flex flex-col items-center
        justify-center gap-[20px] px-[20px]" onSubmit={handleSignUp}>

        <h1 className="text-white text-[30px] font-semibold mb-[30px]" > Register to
          <span className=" text-blue-400"> Virtual Assistant</span>
        </h1>

        <input type="text" placeholder="Enter your Name" className="w-lg 
             h-[40px] outline-none border-2 border-white bg-transparent
               text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full
                text-[18px]"required onChange={(e)=>setName(e.target.value)} value={name}></input>

        <input type="email" placeholder="Enter your Email" className="w-lg 
             h-[40px] outline-none border-2 border-white bg-transparent
               text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full
                text-[18px]"
                required onChange={(e)=>setEmail(e.target.value)} value={email}
                ></input>


        <div className="relative w-full h-[40px]">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full h-full border-2 border-white bg-transparent text-white rounded-full text-[18px] placeholder-gray-300 px-[20px] pr-[45px] outline-none"
            required onChange={(e)=>setPassword(e.target.value)} value={password}
          />
          {!showPassword && <IoIosEyeOff
            className="absolute top-1/2 right-[15px] transform -translate-y-1/2 w-[25px] h-[25px] text-white cursor-pointer"
            onClick={() => setShowPassword(true)}
          />}

          {showPassword && <IoIosEye
            className="absolute top-1/2 right-[15px] transform -translate-y-1/2 w-[25px] h-[25px] text-white cursor-pointer"
            onClick={() => setShowPassword(false)}
          />}

        </div>
        {err.length>0 && <p className="text-red-500 text-[17px]">
          *{err}</p>}

        <button className="min-w-[150px] h-[40px] mt-[30px] text-black font-semibold bg-white rounded-full
text-[19px] "disabled={loading}>{loading?"Loading...":"Sign UP"}</button>

        <p className="text-white text-[18px] cursor-pointer" onClick={() => navigate("/signin")}>Already have an account ?
          <span className="text-blue-400">Sign In</span></p>
      </form>
    </div>
  )
}

export default SignUp