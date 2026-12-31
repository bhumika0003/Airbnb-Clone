import { FaEye } from "react-icons/fa";
import { BsFillEyeSlashFill } from "react-icons/bs";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    let [show,setShow] = useState(false);
    let navigate = useNavigate();
  return(
    <div className='w-[100vw] h-[100vh] flex items-center justify-center'>
            <form action="" className='max-w-[900px] w-[90%] h-[600px] flex items-center justify-center flex-col md:items-start gap-[10px]'>
                <h1 className='text-[30px] text-[black]'>Welcome to Airbnb</h1>
                <div className='w-[90%] flex items-start justify-start flex-col gap-[10px] '>
                    <label htmlFor="email" className='text-[20px]'>Email</label>
                    <input type="text" id="email" className='w-[90%] h-[40px] border-[2px] border-[#555656] rounded-lg text-[18px] px-[20px]'/>
                </div>
                <div className='w-[90%] flex items-start justify-start flex-col gap-[10px] relative'>
                    <label htmlFor="password" className='text-[20px]'>Password</label>
                    <input type={show?"text":"password"} id="password" className='w-[90%] h-[40px] border-[2px] border-[#555656] rounded-lg text-[18px] px-[20px]'/>
                    {!show && <FaEye className='w-[20px] h-[22px] absolute right-[12%] bottom-[10px] cursor-pointer' onClick={()=> setShow(prev => !prev)}/>}
                    {show && <BsFillEyeSlashFill  className='w-[20px] h-[22px] absolute right-[12%] bottom-[10px] cursor-pointer' onClick={()=> setShow(prev => !prev)}/>}
                </div>
                <button className='px-[50px] py-[10px] bg-[#ff385c] text-[white] text-[18px] md:px-[100px] rounded-lg'>Login</button>
                <p className='text-[18px] '>Create new account <span className='text-[19px] text-[#ff385c] cursor-pointer'onClick={() => navigate("/SignUp")}> SignUp</span></p>
            </form>
        </div>
  )
}

export default Login;