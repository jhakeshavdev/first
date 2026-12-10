import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const Footer = () => {

 const [theme,setTheme] = useContext(ThemeDataContext)

  return (
    <div className='flex items-center justify-between bg-green-200'>
        <h1>Footer</h1>
        <h2>{theme}</h2>
        <button className='bg-red-500 rounded text-xs pl-1 pr-1 pb-0.5 ' onClick={()=>{
          if(theme=='Light'){
            setTheme('Dark')
          }
          else{
            setTheme('Light')
          }
        }}>Change theme</button>
    </div>
  )
}

export default Footer