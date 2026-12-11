import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const navigate = useNavigate()

  return (
    <div className='absolute top-[50vh] left-[50vw] translate-[-50%] text-center'>
        <h1 className='text-2xl mb-2'>This is Home page</h1>
        <button className='cursor-pointer hover:bg-blue-200 active:scale-95 bg-blue-700 rounded pl-2 pr-2 text-sm font-bold'
         onClick={()=>{
            navigate('/products')
        }}>Explore Products</button>
    </div>
  )
}

export default Home