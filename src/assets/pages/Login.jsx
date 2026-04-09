import axios, { Axios } from 'axios'
import React, { useState } from 'react'
import Cookies from 'js-cookie';
import { Link, useNavigate } from 'react-router'

const Login = () => {
    const navigate = useNavigate()
    const [fromData, SetFromData] = useState({ username: null, password: null })
    const [Erro, UpdateErro] = useState({ usernameErro: 'border-gary-100', passwordErro: 'border-gary-100' })


    const handelLogin = (e) => {
        e.preventDefault()
        if (!fromData.username) UpdateErro((prev) => ({ ...prev, usernameErro: 'border-red-500' }))
        if (!fromData.password) return UpdateErro((prev) => ({ ...prev, passwordErro: 'border-red-500' }))
        axios.post('https://api.freeapi.app/api/v1/users/login', fromData, { headers: { accept: 'application/json', 'content-type': 'application/json' }, })
            .then((res) => {
                Cookies.set('accessToken', res.data.data.accessToken)
                Cookies.set('refreshToken', res.data.data.refreshToken)
                console.log(res)
            })
            .catch((err) => console.log(err))
    }








    return (
        <>
            <div className='w-full h-screen bg- bg-gray-400 flex justify-center items-center'>
                <form onSubmit={handelLogin} className='w-fit bg- bg-green-200 p-2'>
                    <h2 className='text-4xl font-medium text-black text-center'>Sign in</h2>

                    {/* user Name  */}
                    <div>
                        <h2 className='text-lg font-medium text-black '>User Name</h2>
                        <input onChange={(e) => {
                            UpdateErro((prev) => ({ ...prev, usernameErro: 'border-gray-100' }))
                            SetFromData((prev) => ({ ...prev, username: e.target.value }

                            ))
                        }} className={`w-100 h-10 bg-gray-100 rounded-[5px] border-2 outline-none pl-2 mt-2 ${Erro.usernameErro}`} placeholder='User Name' type="text" />
                    </div>

                    {/* Password  */}
                    <div>
                        <h2 className='text-lg font-medium text-black '>Password</h2>
                        <input onChange={(e) => {
                            UpdateErro((prev) => ({ ...prev, passwordErro: 'border-gray-100' }))
                            SetFromData((prev) => ({ ...prev, password: e.target.value }

                            ))
                        }}
                            className={`w-100 h-10 bg-gray-100 rounded-[5px] border-2 outline-none pl-2 mt-2 ${Erro.passwordErro}`} placeholder='Password' type="Password" />
                    </div>

                    <button className='w-full h-10 bg-black mt-5 text-white text-lg font-medium rounded-2xl active:scale-[1.1]'>Login</button>
                    <p className='text-sm font-normal text-black mt-5'>Don't have an account?<Link to={'/'} className='font-medium text-blue-400'>Register</Link></p>

                </form>

            </div>

        </>
    )
}

export default Login