import React, { createContext, useState } from 'react'

export const Api_Context = React.createContext(null)

const ApiContext = (props) => { 

    const [data, setData]= useState([
        {login: '',
          name: '',
        avatar_url: '',
        bio: '',
        location: '',
        followers: '',
        following: '',
      }
    ])    
    
  return (
    <Api_Context.Provider value={{data, setData}}>
        {props.children}
    </Api_Context.Provider>
  )
}

export default ApiContext