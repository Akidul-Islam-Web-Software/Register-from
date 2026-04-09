import React, { useState } from 'react'
import { Link } from 'react-router'
import { GoEye } from "react-icons/go";
import { FiEyeOff } from "react-icons/fi";
import axios from 'axios';
import { Bounce, toast } from 'react-toastify';



const Register = () => {

    // 
    const [showPassword, UpdatePassword] = useState(false)
    const [UserName, UpdateUserName] = useState(null)
    const [Email, UpdateEmail] = useState(null)
    const [Passwordd, UpdatePasswordd] = useState(null)
    const [ConfirmPassword, UpdateConfirmPassword] = useState(null)

    // All erro handel
    const [UserNameErro, UpdateUserNameErro] = useState('border-gary-100')
    const [EmailErro, UpdateEmailErro] = useState('border-gary-100')
    const [PasswordErro, UpdatePasswordErro] = useState('border-gary-100')
    const [ConfirmPasswordErro, UpdateConfirmPasswordErro] = useState('border-gary-100')


    const handelRegister = (e) => {
        e.preventDefault()
        if (!UserName) UpdateUserNameErro('border-red-500')
        if (!Email) UpdateEmailErro('border-red-500')
        if (!Passwordd) UpdatePasswordErro('border-red-500')
        if (!ConfirmPassword) UpdateConfirmPasswordErro('border-red-500')
        if (Passwordd !== ConfirmPassword) { return UpdateConfirmPasswordErro('border-red-500') }

        axios.post('https://api.freeapi.app/api/v1/users/register', {

            username: UserName,
            email: Email,
            password: Passwordd,
            role: "ADMIN",
        },
            { headers: { accept: 'application/json', 'content-type': 'application/json' }, })
            .then((res) => {
                toast.success('Registation is Successfully', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    transition: Bounce,
                });
            })
            .catch((err) => {
                toast.error(err.response.data.message, {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    transition: Bounce,
                });
            })


    }


    return (
        <>
            <div className='w-full h-screen bg- bg-gray-400 flex justify-center items-center'>
                <form onSubmit={handelRegister} className='w-fit bg- bg-green-200 p-2'>
                    <h2 className='text-4xl font-medium text-black text-center'>Sign Up</h2>
                    {/* user Name  */}
                    <div>
                        <h2 className='text-lg font-medium text-black '>User Name</h2>
                        <input
                            onChange={(e) => { UpdateUserName(e.target.value); UpdateUserNameErro('border-gary-100') }}
                            className={`w-100 h-10 bg-gray-100 rounded-[5px] outline-none pl-2 mt-2 border-2  ${UserNameErro}`}
                            placeholder='User Name' type="text" />
                    </div>
                    {/* Email  */}
                    <div>
                        <h2 className='text-lg font-medium text-black '>Email</h2>
                        <input
                            onChange={(e) => { UpdateEmail(e.target.value); UpdateEmailErro('border-gary-100') }}

                            className={`w-100 h-10 bg-gray-100 rounded-[5px] outline-none pl-2 mt-2 border-2 ${EmailErro}`}
                            placeholder='Email' type="email" />
                    </div>
                    {/* Password  */}
                    <div className=' relative'>
                        <h2 className='text-lg font-medium text-black '>Password</h2>
                        <input
                            onChange={(e) => { UpdatePasswordd(e.target.value); UpdatePasswordErro('border-gary-100') }}

                            className={`w-100 h-10 bg-gray-100 rounded-[5px] outline-none pl-2 mt-2 border-2 ${PasswordErro}`}
                            placeholder='Password'
                            type={showPassword ? "text" : "Password"} />

                        {showPassword ?
                            <div onClick={() => UpdatePassword(!showPassword)} className="absolute top-12.75 right-3">
                                <GoEye /></div>
                            :
                            <div onClick={() => UpdatePassword(!showPassword)} className="absolute top-12.75 right-3">
                                <FiEyeOff /></div>
                        }

                    </div>

                    {/* Confirm Password  */}
                    <div>
                        <h2 className='text-lg font-medium text-black '>Confirm Password</h2>
                        <input
                            onChange={(e) => { UpdateConfirmPassword(e.target.value); UpdateConfirmPasswordErro('border-gary-100') }}

                            className={`w-100 h-10 bg-gray-100 rounded-[5px] outline-none pl-2 mt-2 border-2 ${ConfirmPasswordErro}`}
                            placeholder='Confirm Password'
                            type={showPassword ? "text" : "Password"} />

                        {showPassword ?
                            <div onClick={() => UpdatePassword(!showPassword)} className="absolute top-12.75 right-3">
                                <GoEye /></div>
                            :
                            <div onClick={() => UpdatePassword(!showPassword)} className="absolute top-12.75 right-3">
                                <FiEyeOff /></div>
                        }

                    </div>


                    <button className='w-full h-10 bg-black mt-5 text-white text-lg font-medium rounded-2xl active:scale-[1.1]'>Register</button>
                    <p className='text-sm font-normal text-black mt-5'>Already have an account? <Link to={'/Login'} className='font-medium text-blue-400'>Login</Link></p>

                </form>

            </div>

        </>
    )
}

export default Register