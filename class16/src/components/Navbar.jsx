import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { changeThemeToDark, changeThemeToLight } from '../redux/slices/ThemeSlice'

const Navbar = () => {
    const theme =useSelector((state)=>state.theme.value)

  const dispatch=  useDispatch()
  return (
    <div>
        <h1>Your current theme is {theme}</h1>
        <button onClick={()=>{
            dispatch(changeThemeToLight())
        }}>Change theme to light</button>
        <button onClick={()=>{
            dispatch(changeThemeToDark())
        }}>Change theme to Dark</button>
    </div>
  )
}

export default Navbar