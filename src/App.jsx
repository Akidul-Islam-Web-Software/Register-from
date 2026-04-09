import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterContextProvider } from 'react-router'
import Register from './assets/pages/Register'
import { RouterProvider } from 'react-router/dom'
import Login from './assets/pages/Login'
import { ToastContainer } from 'react-toastify'



const App = () => {

  const myRoute = createBrowserRouter(
    createRoutesFromElements(
      
      <Route>
        <Route path='/' element={<Register />} />
        <Route path='/Login' element={<Login />} />
      </Route>
    ))

  return (
    <>
    <ToastContainer/>
      <RouterProvider router={myRoute} />

    </>
  )
}

export default App