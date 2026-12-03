import React,{useState} from 'react'
import Navbar from './components/Navbar'
import AllSection from './components/AllSection'
import Footer from './components/Footer'

const App = () => {

  const [Theme, setTheme] = useState('light')  

  const changeTheme =(newTheme)=>{
    setTheme(newTheme)
  }
  return (
    <div className=' text-white h-full w-full'>
      <h1>The Theme is {Theme}</h1>
      <Navbar changeTheme={changeTheme}/>
      
    </div>
  )
}

export default App

// Context API :- It is used for data centralisation (Centralisation means ki aap data centre me rkhte ho aur any component can access that data ). 
// Props drilling ka problem solve kar deta hai context API 
