import React,{useState} from 'react'

const Navbar = (props) => {

  const [newTheme, setnewTheme] = useState('')

  return (
    <div >
      <form onSubmit={(e)=>{
        e.preventDefault()
        
        props.changeTheme(newTheme)

        setnewTheme('')
      }}>
        <input className='bg-lime-50 mr-5'
        value={newTheme}
        onChange={(e)=>{
          setnewTheme(e.target.value)
        }}
        type="text"
         placeholder='Enter Theme'
         />
        <button className='bg-blue-400 rounded pl-2 pr-2 pb-0.5 active:scale-95' onSubmit={()=>{

        }}>Submit</button>
      </form>
    </div>
  )
}

export default Navbar