import React, { createContext } from 'react'

export const UserDataContext = createContext()

const UserContext = (props) => {

    const User = 'Keshav'

  return (
    <div>
        <UserDataContext.Provider value={User}>
            {props.children}
        </UserDataContext.Provider>

    </div>
  )
}

export default UserContext