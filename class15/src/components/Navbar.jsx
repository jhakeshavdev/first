import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const Navbar = () => {

  const [theme,setTheme] = useContext(ThemeDataContext)

  return (
    <div className='flex items-center justify-between bg-blue-200'>
        <h1>Navbar</h1>
        <h2>{theme}</h2>
        <button className='bg-red-600 rounded text-xs pl-1 pr-1 pb-0.5 active:scale-95 cursor-pointer hover:bg-red-400' onClick={()=>{
          if(theme=='Light'){
          setTheme('dark')
          }
          else{
            setTheme("Light")
          }
        }}>Change Theme</button>
    </div>
  )
}

export default Navbar