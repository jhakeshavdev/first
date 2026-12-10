import { useState } from "react"
import React,{ createContext } from 'react'

export const ThemeDataContext = createContext()

const ThemeContext = (props) => {

  const [theme, setTheme] = useState('Light')

  return (
    <div>
        <ThemeDataContext.Provider value={[theme,setTheme]}>
            {props.children}
        </ThemeDataContext.Provider>
    </div>
  )
}

export default ThemeContext