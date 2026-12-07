import React, { useContext } from 'react'
import  { UserDataContext } from '../context/UserContext'

const Navbar = () => {
   const data =  useContext(UserDataContext)
  return (
    <div className='bg-emerald-600 h-10 w-full'>
        <h1>This is Navbar {data}</h1>
            
    </div>
  )
}

export default Navbar